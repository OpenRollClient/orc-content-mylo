import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as rules from "./src/rules.ts";
import {
  EMyloPrintedKeywordFlags,
  EMyloCardKind,
  EMyloRarity,
  EMyloLineage,
  EMyloAbilityFamily,
} from "./src/types.ts";

// The published contract only uses records, scalar fields, enums and arrays.
// Reject an unfamiliar declaration instead of silently omitting validation.
const records = new Map();
const contract = readFileSync(
  new URL("./src/rules.ts", import.meta.url),
  "utf8",
);
for (const [, name, body] of contract.matchAll(
  /export interface (\w+)\s*\{([^{}]*)\}/g,
)) {
  const fields = new Map();
  for (const line of body.trim().split("\n")) {
    const match = line
      .trim()
      .replace(/;$/, "")
      .match(/^readonly (\w+)(\??): (?:readonly )?(\w+)(\[\])?( \| null)?$/);
    assert(match, "Unsupported field in " + name + " " + line);
    const [, field, optional, type, array, nullable] = match;
    fields.set(field, { optional, type, array, nullable });
  }
  records.set(name, fields);
}
function check(value, name, path, depth = 0) {
  assert(depth < 40, "Excessive rule nesting in " + path);
  if (name === "number") return assert(Number.isSafeInteger(value), path);
  if (name === "string") return assert.equal(typeof value, "string", path);
  if (name === "1") return assert.equal(value, 1, path);
  if (Object.hasOwn(rules, name)) {
    const allowed = Object.values(rules[name]);
    if (name.endsWith("Flags")) {
      const mask = allowed.reduce(
        (bits, flag) => (typeof flag === "number" ? bits | flag : bits),
        0,
      );
      return assert(
        Number.isSafeInteger(value) &&
          (value | 0) === value &&
          !(value & ~mask),
        path,
      );
    }
    return assert(allowed.includes(value), path + " unknown value " + value);
  }
  const fields = records.get(name);
  assert(
    fields && value && typeof value === "object" && !Array.isArray(value),
    path,
  );
  for (const key of Object.keys(value))
    assert(fields.has(key), path + " unknown field " + key);
  for (const [key, { optional, type, array, nullable }] of fields) {
    if (optional && !Object.hasOwn(value, key)) continue;
    const data = value[key],
      label = path + "." + key;
    if (nullable && data === null) continue;
    if (array) {
      assert(Array.isArray(data), label);
      data.forEach((item, i) =>
        check(item, type, label + "[" + i + "]", depth + 1),
      );
    } else check(data, type, label, depth + 1);
  }
}

const keys = new Set([
  "printingNumber",
  "name",
  "kind",
  "lineage",
  "rarity",
  "cost",
  "force",
  "printedKeywords",
  "abilityFamilies",
  "abilityNotes",
  "abilityTextEs",
  "flavorText",
  "goldValue",
  "copyLimit",
  "source",
  "rules",
  "behavior",
  "deferredReason",
  "original",
]);
const text = (value) => typeof value === "string" && value.trim().length > 0;
const natural = (value) => Number.isSafeInteger(value) && value >= 0;
const printedMask = Object.values(EMyloPrintedKeywordFlags).reduce(
  (mask, bit) => (typeof bit === "number" ? mask | bit : mask),
  0,
);
const validKeywords = (value) => natural(value) && (value & printedMask) === value;
export function validateEntry(entry, slug, flavorOnly) {
  const { source } = entry;
  assert(
    text(source.torSlug) &&
      text(source.catalogueName) &&
      natural(source.recordId),
    slug,
  );
  assert(
    Object.keys(source).every((k) =>
      ["torSlug", "catalogueName", "recordId", "unityArtworkId"].includes(k),
    ),
    slug,
  );
  validateCard(entry, slug);

  const { behavior, rules: modifiers } = entry;
  if (flavorOnly !== undefined) {
    assert(
      flavorOnly === 1 &&
        text(entry.abilityTextEs) &&
        !entry.printedKeywords &&
        !entry.abilityFamilies.length &&
        !entry.abilityNotes.length &&
        !entry.deferredReason &&
        !modifiers &&
        !behavior.length &&
        entry.kind !== EMyloCardKind.Talisman,
      slug + " invalid flavor-only printing",
    );
    return;
  }
  if (entry.deferredReason) return;
  for (const ability of behavior)
    assert(
      ability.operations.length ||
        ability.activationCosts?.length ||
        (ability.trigger === rules.EMyloDuelAbilityTrigger.Enter &&
          ability.condition),
      slug + " empty trigger",
    );

  if (behavior.length) return;
  const hasPassive = Object.entries(modifiers ?? {}).some(([key, value]) => {
    if (key === "cardNameKey" || key === "rarity") return false;
    if (Array.isArray(value)) return value.length > 0;
    if (value && typeof value === "object")
      return Object.values(value).some(Boolean);
    return Boolean(value);
  });
  if (
    entry.kind === EMyloCardKind.Talisman ||
    text(entry.abilityTextEs) ||
    entry.abilityFamilies.length ||
    entry.abilityNotes.length
  )
    assert(hasPassive, slug + " missing executable ability");
}

// Local exports retain their own identity. They have no TOR record ID.
export function validateLocalEntry(entry, slug) {
  const { source } = entry;
  assert.deepEqual(Object.keys(source).sort(), ["catalogueName", "legacyId"]);
  assert(text(source.legacyId) && text(source.catalogueName), slug);
  validateCard(entry, slug);
}

export function validateOriginalEntry(entry, slug, collection) {
  assert.deepEqual(entry.source, { origin: "mythos-original", collection });
  for (const key of [
    "abilityTextEs",
    "flavorText",
    "deferredReason",
    "original",
  ])
    assert(!Object.hasOwn(entry, key), slug + " has a legacy field");
  const { flavor, ...data } = entry;
  for (const localized of [flavor, data.name]) {
    assert.deepEqual(
      Object.keys(localized).sort(),
      ["de", "en", "es", "fr", "jp", "zh"],
      slug,
    );
    assert(Object.values(localized).every(text), slug);
  }
  validateCard(data, slug);
}

function validateCard(entry, slug) {
  for (const key of Object.keys(entry))
    assert(keys.has(key), slug + " unexpected field " + key);
  const {
    kind,
    cost,
    lineage,
    rarity,
    force,
    behavior,
    name,
    rules: modifiers,
    original,
  } = entry;
  assert(text(name.en) && text(name.es), "Missing names for " + slug);
  assert(
    Object.values(EMyloCardKind).includes(kind) &&
      Object.values(EMyloLineage).includes(lineage) &&
      Object.values(EMyloRarity).includes(rarity),
    slug,
  );
  if (Object.hasOwn(entry, "copyLimit"))
    assert(
      natural(entry.copyLimit) &&
        entry.copyLimit > 0 &&
        entry.copyLimit <= 50 &&
        !(entry.printedKeywords &
          (EMyloPrintedKeywordFlags.Unique | EMyloPrintedKeywordFlags.Mercenary)),
      slug + " invalid copy limit",
    );
  assert(
    natural(cost) &&
      (force === null || natural(force)) &&
      validKeywords(entry.printedKeywords),
    slug,
  );
  assert(
    entry.abilityFamilies.every((f) =>
      Object.values(EMyloAbilityFamily).includes(f),
    ) && entry.abilityNotes.every((n) => typeof n === "string"),
    slug,
  );
  if (original)
    assert(
      Object.values(EMyloCardKind).includes(original.kind) &&
        validKeywords(original.printedKeywords),
      slug,
    );
  assert(Array.isArray(behavior), slug);
  if ("deferredReason" in entry) {
    assert(
      text(entry.deferredReason) && behavior.length === 0 && !modifiers,
      slug + " deferred card cannot run",
    );
    return;
  }
  for (const field of ["abilities", "id", "kind", "lineage", "cost", "force"])
    assert(
      !Object.hasOwn(modifiers ?? {}, field),
      slug + " duplicate field " + field,
    );
  check(
    {
      id: slug,
      kind,
      cost,
      lineage,
      force: force ?? 0,
      flags: 0,
      forceModifiers: [],
      ...modifiers,
      abilities: behavior,
    },
    "IMyloDuelCardConfig",
    slug,
  );
}
// The editor uses named flags. The wire format stays compact and identical
// across runtimes. Read the flag type from the same contract used by check().
export function resolveFlags(data, toNames = false) {
  function flags(value, vocabulary) {
    if (toNames) {
      if (!Number.isSafeInteger(value)) return value;
      if (vocabulary[value]) return value ? [vocabulary[value]] : [];
      const parts = Object.entries(vocabulary)
        .filter(
          ([, bit]) =>
            typeof bit === "number" &&
            bit > 0 &&
            (bit & (bit - 1)) === 0 &&
            value & bit,
        )
        .map(([name]) => name);
      assert.equal(
        parts.reduce((n, k) => n | vocabulary[k], 0),
        value,
      );
      return parts;
    }
    if (!Array.isArray(value)) return value;
    let mask = 0;
    for (const name of value) {
      const bit = vocabulary[name];
      assert(
        typeof name === "string" &&
          Object.hasOwn(vocabulary, name) &&
          typeof bit === "number" &&
          bit > 0 &&
          !(mask & bit),
        "Invalid or duplicate flag " + name,
      );
      mask |= bit;
    }
    return mask;
  }
  function convert(value, name) {
    if (value == null) return value;
    if (name.endsWith("Flags")) return flags(value, rules[name]);
    if (!records.has(name)) return value;
    const result = { ...value };
    for (const [k, field] of records.get(name)) {
      if (!Object.hasOwn(value, k)) continue;
      result[k] = field.array
        ? value[k].map((v) => convert(v, field.type))
        : convert(value[k], field.type);
    }
    return result;
  }
  const result = {
    ...data,
    printedKeywords: flags(data.printedKeywords, EMyloPrintedKeywordFlags),
  };
  if (data.original)
    result.original = {
      ...data.original,
      printedKeywords: flags(
        data.original.printedKeywords,
        EMyloPrintedKeywordFlags,
      ),
    };
  if (data.rules) result.rules = convert(data.rules, "IMyloDuelCardConfig");
  result.behavior = data.behavior.map((item) =>
    convert(item, "IMyloDuelAbilityConfig"),
  );
  return result;
}
