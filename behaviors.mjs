import assert from "node:assert/strict";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import * as rules from "./src/rules.ts";

const root = join(import.meta.dir, "src/behaviors");
const read = (name) =>
  JSON.parse(readFileSync(join(root, name + ".json"), "utf8"));
const locales = ["de", "en", "es", "fr", "jp", "zh"];
const vocabulary = rules.EMyloDuelOperation;
const zones = Object.fromEntries(
  Object.entries(rules.EMyloDuelZone).map(([key, value]) => [
    value,
    rules.EMyloDuelZoneFlags[key],
  ]),
);
function localized(text, path) {
  assert.deepEqual(Object.keys(text).sort(), locales, path);
  const tokens = (value) =>
    [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
  for (const locale of locales) {
    assert(
      typeof text[locale] === "string" && text[locale].trim(),
      path + " " + locale,
    );
    assert.deepEqual(
      tokens(text[locale]),
      tokens(text.en),
      path + " " + locale,
    );
    assert(!/[{}]/.test(text[locale].replace(/\{\w+\}/g, "")), path);
  }
}
function dictionary(values, group, path) {
  assert.deepEqual(Object.keys(group).sort(), [...values].sort(), path);
  for (const [slug, text] of Object.entries(group))
    localized(text, path + "." + slug);
}
function loadBehaviors() {
  const folder = join(root, "entries");
  assert.deepEqual(
    readdirSync(folder).sort(),
    Object.values(vocabulary).sort(),
  );
  return Object.fromEntries(
    Object.values(vocabulary).map((slug) => {
      const dir = join(folder, slug),
        path = join(dir, "index.ts");
      assert(lstatSync(dir).isDirectory() && lstatSync(path).isFile(), slug);
      const match = readFileSync(path, "utf8")
        .trim()
        .match(
          /^import type\s*\{\s*IMyloBehaviorEntry\s*\}\s*from\s*["']\.\.\/\.\.\/\.\.\/types\.ts["'];?\s*export default\s+(\{[\s\S]*\})\s+satisfies IMyloBehaviorEntry;?$/,
        );
      assert(match, path);
      const { defaults, text, variants = {} } = Bun.JSON5.parse(match[1]);
      assert(defaults && !("kind" in defaults), slug);
      for (const label of [text, ...Object.values(variants)]) {
        localized(label, slug);
        for (const token of label.en.matchAll(/\{(\w+)\}/g))
          assert(
            ["amount", "delta", "cards", "source", "destination"].includes(
              token[1],
            ),
            slug,
          );
      }
      return [slug, { slug, defaults, text, variants }];
    }),
  );
}

export const behaviors = loadBehaviors();

export function library() {
  const events = read("events"),
    grammar = read("grammar"),
    names = read("zones"),
    flags = read("flags"),
    qualifiers = read("qualifiers");
  dictionary(Object.values(rules.EMyloDuelAbilityTrigger), events, "events");
  dictionary(Object.keys(zones), names, "zones");
  dictionary(Object.keys(grammar), grammar, "grammar");
  const groups = {};
  for (const [name, values] of Object.entries(rules)) {
    if (!name.startsWith("EMyloDuel")) continue;
    const suffix = name.slice("EMyloDuel".length),
      key = suffix[0].toLowerCase() + suffix.slice(1);
    if (key.endsWith("Flags")) {
      const singles = Object.entries(values).filter(
        ([, n]) => typeof n === "number" && n > 0 && (n & (n - 1)) === 0,
      );
      if (key === "zoneFlags") continue;
      if (key === "cardKindFlags" || key === "lineageFlags") {
        const labels = qualifiers[key.replace(/Flags$/, "")];
        groups[key] = Object.fromEntries(
          singles.map(([k, n]) => [n, labels[k.toLowerCase()]]),
        );
        continue;
      }
      dictionary(
        singles.map(([k]) => k),
        flags[key],
        key,
      );
      groups[key] = Object.fromEntries(
        singles.map(([k, n]) => [n, flags[key][k]]),
      );
    } else if (!["abilityTrigger", "operation", "zone"].includes(key)) {
      dictionary(Object.values(values), qualifiers[key], key);
    }
  }
  return {
    schema: 1,
    operations: behaviors,
    zoneBits: zones,
    lexicon: { events, grammar, zones: names, ...qualifiers, ...groups },
  };
}

function compileOperation(raw) {
  assert(Object.hasOwn(behaviors, raw.kind), "Unknown behavior " + raw.kind);
  const op = { ...behaviors[raw.kind].defaults, ...raw };
  if (typeof op.fromZones === "string") {
    assert(Object.hasOwn(zones, op.fromZones), "Unknown zone " + op.fromZones);
    op.fromZones = zones[op.fromZones];
  }
  if (op.kind === vocabulary.Draw) {
    assert(
      Object.values(zones).includes(op.fromZones) &&
        op.fromZones !== zones.hand,
      "Draw needs exactly one non-hand source",
    );
    assert(
      Number.isSafeInteger(op.amount) && op.amount >= 0,
      "Invalid draw count",
    );
  }
  for (const field of ["acceptOperations", "fallbackOperations"])
    if (op[field]) op[field] = op[field].map(compileOperation);
  if (op.modes)
    op.modes = op.modes.map((mode) => ({
      ...mode,
      operations: mode.operations.map(compileOperation),
    }));
  return op;
}

export function compileBehavior(list) {
  assert(Array.isArray(list));
  return list.map((item) => ({
    ...item,
    operations: item.operations.map(compileOperation),
  }));
}
