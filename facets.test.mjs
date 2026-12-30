import { expect, test } from "bun:test";
import {
  build,
  loadEntries,
  packEdition,
  verifyEditionFacets,
} from "./build.mjs";
import { packElReto } from "./el-reto.mjs";
import { packReaches } from "./reaches.mjs";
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
const primer = manifest.editions.flatMap(
  ({ path }) => JSON.parse(files.get(path)).cards,
);
const cards = [...primer, ...packElReto().cards, ...packReaches().cards];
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
  expect(byId.size).toBe(2335);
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
      1 << (10 + ids.indexOf(card.editionId ?? card.source.editionId)),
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

test("Given a search for movement, reading hidden cards without moving them is excluded but reordering remains visible", () => {
  for (const id of [
    "mylo-057-015-seth",
    "mylo-057-082-loki",
    "mylo-057-169-dagon",
  ]) {
    const { familyFlags } = byId.get(id).facets;
    expect(familyFlags & Family.LookOrReveal).toBe(Family.LookOrReveal);
    expect(familyFlags & Family.MoveOrReorder).toBe(Family.None);
  }
  const chimera = byId.get("mylo-057-089-la-quimera").facets;
  expect(chimera.familyFlags & Family.MoveOrReorder).toBe(Family.MoveOrReorder);
  expect(chimera.familyFlags & Family.Mill).toBe(Family.Mill);
  const poseidon = byId.get("mylo-057-115-poseidon").facets;
  expect(poseidon.familyFlags & Family.LookOrReveal).toBe(Family.None);
  expect(poseidon.familyFlags & Family.Draw).toBe(Family.Draw);
  expect(poseidon.familyFlags & Family.Mill).toBe(Family.Mill);
  const venus = byId.get("mylo-044-014-venus").facets;
  expect(venus.familyFlags & Family.MoveOrReorder).toBe(Family.MoveOrReorder);
});

test("Given cards with continuous and combat rules, their serialized effects remain searchable without editorial tags", () => {
  for (const [id, required] of [
    ["mylo-057-011-ser-abominable", Family.ModifyForce],
    ["mylo-057-043-atlas", Family.Protection],
    ["mylo-057-009-pegaso", Family.MoveOrReorder],
    ["mylo-057-020-gnomos-burlones", Family.Destroy | Family.Search],
    ["mylo-057-054-bunyip", Family.Destroy],
    ["mylo-057-102-kordrag", Family.Destroy | Family.AttackOrBlock],
    ["mylo-057-146-quetzalcoatl", Family.Draw | Family.Discard],
    ["mylo-057-151-kraken", Family.ModifyForce | Family.Destroy | Family.Protection],
    ["mylo-057-159-hada-viviana", Family.AttackOrBlock],
    ["mylo-057-164-fu-hi", Family.AttackOrBlock | Family.Protection],
  ]) {
    const raw = { ...byId.get(id), abilityFamilies: [] };
    const masks = cardFacets(57, raw);
    expect(masks.familyFlags & required).toBe(required);
  }
  const spell = byId.get("mylo-057-164-fu-hi");
  expect(
    cardFacets(57, { ...spell, abilityFamilies: [] }).familyExtraFlags &
      Extra.DamageOrReflection,
  ).toBe(Extra.DamageOrReflection);
});

test("Given printed traits, the deck and search see the same copy caps, protection and play permissions", () => {
  for (const [id, required] of [
    ["mylo-043-003-felipe-ii", Keyword.Unique],
    ["mylo-043-006-saladino", Keyword.Unique],
    ["mylo-043-041-cruzada-de-los-ninos", Keyword.Unique],
    ["mylo-043-063-ataque-a-traicion", Keyword.Unique],
    ["mylo-044-020-legionario", Keyword.Mercenary],
    ["mylo-019-024-dragon-de-bronce", Keyword.Challenger],
    ["mylo-057-138-kasewats", Keyword.Fury],
    ["mylo-044-035-ariete", Keyword.Machinery],
    ["mylo-045-069-moy-mell", Keyword.Errante],
    [
      "mylo-046-243-macda-tho",
      Keyword.Indestructible | Keyword.Unbanishable | Keyword.Unique,
    ],
    ["mylo-047-243-dario-el-grande", Keyword.Fury | Keyword.Unblockable],
    ["mylo-019-149-piqueros", Keyword.Exhume],
    ["mylo-019-047-dragon-dorado", Keyword.Flash | Keyword.Unique],
  ]) {
    const card = byId.get(id);
    expect(card.printedKeywords & required).toBe(required);
    expect(card.facets.keywordFlags & required).toBe(required);
  }
  const basajaun = byId.get("mylo-057-095-el-basajaun").facets;
  expect(basajaun.keywordFlags & Keyword.Challenger).toBe(Keyword.None);
  expect(basajaun.familyFlags & Family.MoveOrReorder).toBe(Family.MoveOrReorder);
  const temporary = byId.get("mylo-020-037-prometeo").facets;
  expect(temporary.keywordFlags & Keyword.Fury).toBe(Keyword.Fury);
  expect(temporary.keywordFlags & Keyword.Unblockable).toBe(Keyword.None);
  const legacy = JSON.parse(
    files.get(manifest.editions.find((e) => e.editionId === 19).path),
  );
  const index = legacy.cards.findIndex(
    (card) => card.id === "mylo-019-007-sir-galahad",
  );
  expect(legacy.cards[index].facets.keywordFlags & Keyword.Fury).toBe(
    Keyword.Fury,
  );
  expect(legacy.original[index].printedKeywords).toBe(Keyword.None);
});
