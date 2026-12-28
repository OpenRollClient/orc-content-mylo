import assert from "node:assert/strict";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { compileBehavior } from "./behaviors.mjs";
import { EMyloLineage } from "./src/types.ts";
import { MYTHOS_EL_RETO_LINEAGES } from "./src/collections/el-reto/lineages.ts";
import { cardFacets } from "./src/facets.ts";
import { resolveFlags, validateLocalEntry } from "./validate.mjs";

const folder = join(import.meta.dir, "src/collections/el-reto/entries");
const wrapper =
  /^import type\s*\{\s*IMyloLocalCardEntry\s*\}\s*from\s*["']\.\.\/\.\.\/\.\.\/\.\.\/types\.ts["'];?\s*export default\s+(\{[\s\S]*\})\s+satisfies IMyloLocalCardEntry;?$/;

export function readElReto() {
  return readdirSync(folder, { withFileTypes: true }).map((entry) => {
    assert(
      entry.isDirectory() && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name),
    );
    const file = join(folder, entry.name, "index.ts");
    assert(lstatSync(file).isFile(), file);
    const match = readFileSync(file, "utf8").trim().match(wrapper);
    assert(match, "Expected one data-only local entry in " + file);
    return { slug: entry.name, data: Bun.JSON5.parse(match[1]) };
  });
}

// Only the executable data and attribution keys enter the headless starter.
// Source prose stays in the private reference archive outside this package.
export function packElReto(entries = readElReto()) {
  const identities = new Set();
  const cards = entries
    .map(({ slug, data }) => {
      const { ordinary, ...record } = data;
      assert(
        !Object.hasOwn(record, "abilityTextEs") &&
          !Object.hasOwn(record, "flavorOnly"),
        slug,
      );
      const fields = resolveFlags({
        ...record,
        behavior: record.behavior ?? [],
      });
      const behavior = compileBehavior(fields.behavior);
      const item = { ...fields, behavior };
      validateLocalEntry(item, slug);
      const {
        printingNumber,
        source,
        kind,
        lineage,
        cost,
        force,
        rarity,
        rules,
        deferredReason,
      } = item;
      assert(
        /^[0-9]{3}$/.test(printingNumber) && typeof printingNumber === "string",
        slug,
      );
      assert(
        source.legacyId.endsWith("_el_reto") &&
          source.legacyId.slice(0, -8).replace(/[_-]+/g, "-") === slug,
        "Legacy identity drift " + slug,
      );
      assert(
        !identities.has(source.legacyId),
        "Duplicate legacy identity " + slug,
      );
      identities.add(source.legacyId);
      assert(!Object.hasOwn(item, "original"), slug);
      assert(
        (kind === "ally") === (force !== null),
        "Unexpected force for " + slug,
      );
      assert.equal(
        lineage,
        MYTHOS_EL_RETO_LINEAGES.get(printingNumber) ?? EMyloLineage.None,
        slug,
      );
      const id = "mylo-057-" + printingNumber + "-" + slug;
      const identity = {
        id,
        slug,
        editionId: 57,
        printingNumber,
        printedKeywords: item.printedKeywords,
        abilityFamilies: item.abilityFamilies,
        facets: cardFacets(57, item),
        legacyId: source.legacyId,
        name: item.name,
      };
      if (deferredReason) return { ...identity, deferredReason };
      if (ordinary !== undefined) {
        assert(
          ordinary === 1 &&
            (kind === "ally" || kind === "gold") &&
            !rules &&
            !behavior.length &&
            !item.abilityFamilies.length &&
            !item.printedKeywords,
          "Invalid ordinary printing " + id,
        );
      } else {
        const hasAbility = behavior.some(
          (a) => a.operations.length || a.activationCosts?.length,
        );
        const hasRule = Object.entries(rules ?? {}).some(
          ([key, value]) =>
            key !== "cardNameKey" &&
            (value && typeof value === "object"
              ? Object.values(value).some(Boolean)
              : Boolean(value)),
        );
        assert(hasAbility || hasRule, "Missing implementation " + id);
      }
      assert(!rules?.cardNameKey || rules.cardNameKey === slug, id);
      return {
        ...identity,
        kind,
        lineage,
        cost,
        force,
        rarity,
        behavior,
        rules: { ...rules, cardNameKey: slug },
      };
    })
    .sort((a, b) => Number(a.printingNumber) - Number(b.printingNumber));
  assert.equal(cards.length, 174);
  cards.forEach((row, index) =>
    assert.equal(
      row.printingNumber,
      String(index + 1).padStart(3, "0"),
      "Missing or duplicate printing",
    ),
  );
  // A blind name prompt must be independent of either private deck list.
  const eligible = cards.filter((c) => !c.deferredReason);
  const names = eligible
    .map((c) => ({ key: c.rules.cardNameKey, label: c.name.es }))
    .sort((a, b) => a.key.localeCompare(b.key, "en"));
  assert.equal(new Set(names.map((c) => c.key)).size, names.length);
  assert.equal(new Set(names.map((c) => c.label)).size, names.length);
  for (const card of eligible)
    for (const ability of card.behavior)
      for (const op of ability.operations) {
        if (op.publicNamePool === undefined) continue;
        assert.equal(op.kind, "choose-mode");
        assert.deepEqual(op.publicNamePool, []);
        op.publicNamePool = names;
      }
  return {
    schema: 1,
    editionId: 57,
    cards: eligible,
    deferred: cards.filter((c) => c.deferredReason),
  };
}

if (import.meta.main) {
  const file = join(import.meta.dir, "build", "local", "el-reto.json");
  const result = packElReto();
  await Bun.write(file, JSON.stringify(result) + "\n");
  console.log(
    file,
    result.cards.length + " supported,",
    result.deferred.length + " deferred",
  );
}
