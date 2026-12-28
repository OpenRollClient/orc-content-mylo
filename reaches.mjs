import assert from "node:assert/strict";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { compileBehavior } from "./behaviors.mjs";
import { cardFacets } from "./src/facets.ts";
import { resolveFlags, validateOriginalEntry } from "./validate.mjs";
import releases from "./src/collections/reaches.json" with { type: "json" };

const folder = join(import.meta.dir, "src/collections");
const declaration =
  /^import type\s*\{\s*IMythosOriginalEntry\s*\}\s*from\s*["']\.\.\/\.\.\/\.\.\/\.\.\/types\.ts["'];?\s*export default\s+(\{[\s\S]*\})\s+satisfies IMythosOriginalEntry;?$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function packOriginal(edition, slug, data) {
  assert(slugPattern.test(slug), slug);
  const fields = resolveFlags({ ...data, behavior: data.behavior ?? [] });
  const behavior = compileBehavior(fields.behavior);
  const entry = { ...fields, behavior };
  validateOriginalEntry(entry, slug, edition.slug);
  const {
    printingNumber,
    source,
    name,
    flavor,
    kind,
    lineage,
    rarity,
    cost,
    force,
    rules,
  } = entry;
  assert(
    typeof printingNumber === "string" &&
      /^\d{3}$/.test(printingNumber) &&
      Number(printingNumber) > 0 &&
      Number(printingNumber) <= edition.expectedCount,
    slug,
  );
  assert.equal(kind === "ally", force !== null, slug);
  if (kind === "gold") assert(cost === 0 && !behavior.length && !rules, slug);
  else
    assert(
      cost >= 1 &&
        cost <= 5 &&
        behavior.length &&
        behavior.every((a) => a.operations.length > 0),
      slug,
    );
  assert(!rules?.cardNameKey, slug);
  const id = ["mylo", edition.editionId, printingNumber, slug].join("-");
  return {
    id,
    slug,
    printingNumber,
    printedKeywords: entry.printedKeywords,
    abilityFamilies: entry.abilityFamilies,
    source,
    editionId: edition.editionId,
    name,
    flavor,
    kind,
    lineage,
    rarity,
    cost,
    force,
    behavior,
    rules: { ...rules, cardNameKey: slug },
    facets: cardFacets(edition.editionId, entry),
  };
}

export function packReaches() {
  assert.deepEqual(
    releases.map((x) => x.editionId),
    [701, 702, 703, 704, 705],
  );
  const labels = new Set();
  const cards = [];
  for (const edition of releases) {
    assert(slugPattern.test(edition.slug));
    const dir = join(folder, edition.slug, "entries");
    assert(
      lstatSync(join(folder, edition.slug)).isDirectory() &&
        lstatSync(dir).isDirectory(),
    );
    const entries = readdirSync(dir, { withFileTypes: true });
    assert.equal(entries.length, edition.expectedCount);
    const numbers = new Set();
    for (const item of entries) {
      const path = join(dir, item.name, "index.ts");
      assert(item.isDirectory() && lstatSync(path).isFile(), path);
      const match = readFileSync(path, "utf8").trim().match(declaration);
      assert(match, "Invalid declaration " + path);
      const card = packOriginal(edition, item.name, Bun.JSON5.parse(match[1]));
      assert(!numbers.has(card.printingNumber), "Duplicate number " + path);
      numbers.add(card.printingNumber);
      for (const [language, name] of Object.entries(card.name)) {
        const key = language + ":" + name;
        assert(!labels.has(key), "Duplicate " + key);
        labels.add(key);
      }
      cards.push(card);
    }
  }
  cards.sort(
    (a, b) =>
      a.editionId - b.editionId ||
      Number(a.printingNumber) - Number(b.printingNumber),
  );
  return { schema: 1, releases, cards };
}

if (import.meta.main) {
  const file = join(import.meta.dir, "build", "local", "reaches.json");
  const result = packReaches();
  await Bun.write(file, JSON.stringify(result) + "\n");
  console.log(file, result.cards.length + " original printings");
}
