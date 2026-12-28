import { expect, test } from "bun:test";
import {
  build,
  loadEntries,
  packEdition,
  verifyEditionFacets,
} from "./build.mjs";
import { MYLO_PRIMER_BLOQUE_EDITIONS } from "./src/editions/meta.ts";
import {
  cardFacets,
  EMyloAbilityFamilyFlags as Family,
  EMyloAbilityFamilyExtraFlags as Extra,
  EMyloCardEditionFlags as Edition,
  EMyloDuelCardKindFlags as Kind,
  EMyloDuelLineageFlags as Lineage,
  EMyloPrintedKeywordFlags as Keyword,
  EMyloRarityFlags as Rarity,
} from "./src/facets.ts";
import {
  EMyloAbilityFamily,
  EMyloCardKind,
  EMyloLineage,
  EMyloRarity,
} from "./src/types.ts";

const { manifest, files } = build();
const cards = manifest.editions.flatMap(
  ({ path }) => JSON.parse(files.get(path)).cards,
);
const byId = new Map(cards.map((card) => [card.id, card]));
const amon = byId.get("mylo-021-001-amon");

test("Given a deck filter, matching by edition, kind, lineage, rarity, keyword and ability finds the source printing", () => {
  const matches = cards.filter(
    ({ facets: f }) =>
      f.editionFlags & Edition.DominiosDeRa &&
      f.kindFlags & Kind.Ally &&
      f.lineageFlags & Lineage.Eternal &&
      f.rarityFlags & Rarity.Royal &&
      f.keywordFlags & Keyword.Unique &&
      f.familyFlags & Family.Search,
  );
  expect(matches.map((card) => card.id)).toEqual(["mylo-021-001-amon"]);
  expect(amon.source.recordId).toBe(1749);
  expect(amon.source.editionId).toBe(21);
  expect(amon.slug).toBe("amon");
  expect(amon.abilityFamilies).toEqual([]);
  expect(amon.facets.familyFlags & Family.ResourceCost).toBe(
    Family.ResourceCost,
  );
});

test("Given serialized cards, the search index preserves the authored taxonomy and avoids reserved bits", () => {
  const lookup = (contract, flags) =>
    new Map(
      Object.entries(contract).map(([name, slug]) => [slug, flags[name]]),
    );
  const kind = lookup(EMyloCardKind, Kind);
  const lineage = lookup(EMyloLineage, Lineage);
  const rarity = lookup(EMyloRarity, Rarity);
  const family = lookup(EMyloAbilityFamily, Family);
  const extra = lookup(EMyloAbilityFamily, Extra);
  // The search consumer shares the published bit positions, even for
  // rarities and families that are rare in the current print run.
  for (const [offset, slug] of Object.values(EMyloRarity).entries())
    expect(rarity.get(slug)).toBe(1 << (10 + offset));
  for (const [offset, slug] of Object.values(EMyloAbilityFamily).entries()) {
    const bank = offset < 20 ? family : extra;
    expect(bank.get(slug)).toBe(1 << (10 + (offset % 20)));
  }
  const seen = new Set();
  for (const card of cards) {
    const f = card.facets;
    expect(f.kindFlags).toBe(kind.get(card.kind));
    expect(f.lineageFlags).toBe(lineage.get(card.lineage));
    expect(f.rarityFlags).toBe(rarity.get(card.rarity));
    expect(f.keywordFlags).toBe(card.printedKeywords);
    for (const slug of card.abilityFamilies) {
      seen.add(slug);
      const mask =
        family.get(slug) !== undefined ? f.familyFlags : f.familyExtraFlags;
      const bit = family.get(slug) ?? extra.get(slug);
      expect(mask & bit).toBe(bit);
    }
    for (const mask of Object.values(f)) expect(mask & 0x3ffffc00).toBe(mask);
  }
  expect(seen).toEqual(new Set(Object.values(EMyloAbilityFamily)));
  expect(byId.get("mylo-021-049-qadesh").facets.lineageFlags).toBe(
    Lineage.None,
  );
});

test("Given local and current edition IDs, each resolves to its own stable bit regardless of release order", () => {
  const ids = [19, 43, 20, 44, 45, 46, 21, 47, 57, 701, 702, 703, 704, 705];
  for (const [index, id] of ids.entries()) {
    expect(cardFacets(id, amon).editionFlags).toBe(1 << (10 + index));
  }
  expect(cardFacets(57, amon).editionFlags).toBe(Edition.ElReto);
  expect(cardFacets(705, amon).editionFlags).toBe(Edition.Hushvale);
  for (const card of cards)
    expect(card.facets.editionFlags).toBe(
      1 << (10 + ids.indexOf(card.source.editionId)),
    );
});

test("Given nested modes, opposing choices, and entry conditions, search finds legal branches without merging flag banks", () => {
  const zeus = byId.get("mylo-020-004-el-gran-zeus").facets;
  expect(zeus.familyFlags & Family.Draw).toBe(Family.Draw);
  expect(zeus.familyExtraFlags).toBe(Extra.ChooseModeOrName);
  const qadesh = byId.get("mylo-021-049-qadesh").facets;
  expect(qadesh.familyFlags & Family.Destroy).toBe(Family.Destroy);
  expect(qadesh.familyFlags & Family.ResourceCost).toBe(Family.ResourceCost);
  const chaos = byId.get("mylo-044-026-criaturas-del-caos").facets;
  expect(chaos.familyFlags & Family.TemporaryControl).toBe(
    Family.TemporaryControl,
  );
  expect(byId.get("mylo-045-164-bodach").facets.familyFlags).toBe(
    Family.PlayPermission,
  );
  const daughters = byId.get("mylo-019-182-hijas-del-caldero").facets;
  expect(daughters.familyExtraFlags).toBe(Extra.ExtraTurn);
  expect(daughters.familyFlags & Family.Uniqueness).toBe(Family.None);
  expect(
    byId.get("mylo-044-014-venus").facets.familyFlags & Family.LookOrReveal,
  ).toBe(1 << 29);
});

test("Given grants and modifiers, search finds their effects without advertising them as printed keywords", () => {
  const helios = byId.get("mylo-020-002-helios").facets;
  expect(helios.familyFlags & Family.Protection).toBe(Family.Protection);
  expect(helios.familyFlags & Family.ModifyForce).toBe(Family.ModifyForce);
  expect(helios.keywordFlags).toBe(Keyword.None);
  const prince = byId.get("mylo-019-008-principe-valiant").facets;
  expect(prince.familyFlags & Family.AttackOrBlock).toBe(Family.AttackOrBlock);
  expect(prince.keywordFlags & Keyword.Unblockable).toBe(Keyword.None);
});

test("Given unknown vocabulary or overflow bits, packing rejects the entry and verification rejects stale facets", () => {
  for (const id of [0, 58, 706, "19", NaN])
    expect(() => cardFacets(id, amon)).toThrow();
  for (const patch of [
    { kind: "AnyNonGold" },
    { lineage: "constructor" },
    { rarity: "__proto__" },
    { abilityFamilies: ["toString"] },
    { abilityFamilies: "draw" },
    ...[
      1,
      1 << 23,
      1 << 30,
      1 << 31,
      2 ** 32 + Keyword.Unique,
      1.5,
      "1024",
    ].map((printedKeywords) => ({ printedKeywords })),
  ])
    expect(() => cardFacets(21, { ...amon, ...patch })).toThrow();
  const ra = MYLO_PRIMER_BLOQUE_EDITIONS.find((e) => e.editionId === 21);
  const entries = loadEntries(ra);
  const first = entries[0];
  const pack = (patch) =>
    packEdition(ra, [
      { ...first, data: { ...first.data, ...patch } },
      ...entries.slice(1),
    ]);
  expect(() => pack({ facets: amon.facets })).toThrow();
  expect(() => pack({ printedKeywords: 2 ** 32 + Keyword.Unique })).toThrow();
  verifyEditionFacets(21, [amon]);
  for (const key of Object.keys(amon.facets)) {
    const facets = { ...amon.facets, [key]: amon.facets[key] ^ (1 << 10) };
    expect(() => verifyEditionFacets(21, [{ ...amon, facets }])).toThrow(
      amon.id,
    );
  }
});
