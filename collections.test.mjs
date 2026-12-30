import { expect, test } from "bun:test";
import { packElReto, readElReto } from "./el-reto.mjs";
import { packReaches, packOriginal } from "./reaches.mjs";
import { starterTerms } from "./starter-terms.mjs";
import {
  EMyloAbilityFamilyFlags as Family,
  EMyloCardEditionFlags as Edition,
  EMyloDuelCardKindFlags as Kind,
} from "./src/facets.ts";
import { EMyloDuelCombatFlags } from "./src/rules.ts";
import pilot from "./src/collections/glasswater/entries/mist-pilot-of-bellhaven/index.ts";
import sets from "./src/collections/reaches.json" with { type: "json" };

const rows = readElReto();
const local = packElReto(rows);
const reaches = packReaches();

test("Private collection identities and eligibility are stable regardless of read order", () => {
  expect(packElReto([...rows].reverse())).toEqual(local);
  expect(local.cards.length + local.deferred.length).toBe(174);
  const byID = new Set(local.cards.map((c) => c.id));
  expect(byID.size).toBe(local.cards.length);
  for (const item of local.deferred) {
    expect(byID.has(item.id)).toBe(false);
    expect(item.deferredReason.trim()).not.toBe("");
    expect(item).not.toHaveProperty("behavior");
    expect(item).not.toHaveProperty("rules");
  }
  expect(local.cards.find((c) => c.legacyId === "odin_el_reto")?.id).toBe(
    "mylo-057-001-odin",
  );
  expect(
    local.cards.filter((c) => c.facets.kindFlags === Kind.Gold),
  ).toHaveLength(14);
  expect(
    local.cards
      .filter((c) => c.facets.kindFlags === Kind.Weapon)
      .map((c) => [c.printingNumber, c.cost]),
  ).toEqual([["023", 3], ["045", 2]]);
});

test("A missing ability, a duplicate number or changed legacy ID cannot enter a live deck", () => {
  function edited(change) {
    return rows.map((row) =>
      row.data.printingNumber === "001"
        ? { ...row, data: { ...row.data, ...change } }
        : row,
    );
  }
  expect(() => packElReto(edited({ behavior: [], rules: undefined }))).toThrow(
    /Missing implementation/,
  );
  expect(() => packElReto(edited({ printingNumber: "002" }))).toThrow(
    /duplicate printing/,
  );
  expect(() =>
    packElReto(
      edited({ source: { legacyId: "other_el_reto", catalogueName: "ODIN" } }),
    ),
  ).toThrow(/identity drift/);
  expect(() => packElReto(edited({ deferredReason: "Excluded" }))).toThrow();
});

test("All six local collections participate in numeric filters even when a record is gated", () => {
  const cards = [...local.cards, ...local.deferred, ...reaches.cards];
  expect(new Set(cards.map((c) => c.id)).size).toBe(1005);
  for (const card of cards) {
    const masks = Object.values(card.facets);
    expect(masks).toHaveLength(7);
    expect(
      masks.every((n) => Number.isInteger(n) && n >= 0 && n < 2 ** 30),
    ).toBe(true);
  }
  const picks = cards.filter(
    ({ facets: f }) =>
      f.editionFlags & (Edition.ElReto | Edition.Glasswater) &&
      f.kindFlags & Kind.Ally &&
      f.familyFlags & Family.Draw,
  );
  expect(picks.some((x) => x.facets.editionFlags === Edition.ElReto)).toBe(
    true,
  );
  expect(
    picks.some((x) => x.id === "mylo-701-002-mist-pilot-of-bellhaven"),
  ).toBe(true);
  expect(picks.some((x) => x.facets.editionFlags === Edition.Emberline)).toBe(
    false,
  );
});

test("Original releases have independent provenance and distinct translated names and stories", () => {
  expect(reaches.cards).toHaveLength(831);
  for (const locale of ["en", "es", "de", "fr", "zh", "jp"]) {
    for (const key of ["name", "flavor"]) {
      const texts = reaches.cards.map((c) => c[key][locale].trim());
      expect(texts.includes("")).toBe(false);
      expect(new Set(texts).size).toBe(texts.length);
    }
  }
  for (const release of reaches.releases) {
    const cards = reaches.cards.filter(
      (c) => c.editionId === release.editionId,
    );
    expect(cards).toHaveLength(release.expectedCount);
    expect(
      cards.every(
        (c) =>
          c.source.origin === "mythos-original" &&
          c.source.collection === release.slug,
      ),
    ).toBe(true);
    const designs = cards
      .filter((c) => c.facets.kindFlags !== Kind.Gold)
      .map(
        ({
          kind,
          lineage,
          cost,
          force,
          behavior,
          rules: { cardNameKey, ...rules },
        }) => JSON.stringify([kind, lineage, cost, force, behavior, rules]),
      );
    expect(new Set(designs).size).toBe(designs.length);
  }
});

test("Invalid translations, rule payloads and third-party fields are refused in the original collection", () => {
  const pack = (overrides) =>
    packOriginal(sets[0], "mist-pilot-of-bellhaven", {
      ...pilot,
      ...overrides,
    });
  expect(() => pack({ flavor: { ...pilot.flavor, jp: "" } })).toThrow();
  expect(() => pack({ abilityTextEs: "Unverified" })).toThrow();
  expect(() => pack({ behavior: [] })).toThrow();
  expect(() =>
    pack({ source: { ...pilot.source, collection: "hushvale" } }),
  ).toThrow();
  expect(() =>
    pack({
      behavior: [
        { ...pilot.behavior[0], operations: [{ kind: "script", amount: 1 }] },
      ],
    }),
  ).toThrow();
  expect(() => pack({ printedKeywords: ["InvalidFlag"] })).toThrow();
  expect(() => pack({ cost: -1 })).toThrow();
});

test("Temporary blocking, hidden inspection and hand comparison can be explained in each starter language", () => {
  const labels = starterTerms();
  for (const lang of ["en", "es", "de", "fr", "zh", "jp"]) {
    expect(labels.grammar.inspectOpposingTop[lang].trim()).toBeTruthy();
    expect(
      labels.combatFlags[EMyloDuelCombatFlags.CanBeBlocked][lang].trim(),
    ).toBeTruthy();
    expect(
      labels.attackCondition["require-hand-advantage"][lang].trim(),
    ).toBeTruthy();
  }
});

test("All effect printings are distinct from ordinary cards and source prose stays private", () => {
  expect(local.cards).toHaveLength(174);
  expect(local.deferred).toEqual([]);
  const ordinary = rows.filter(({ data }) => data.ordinary === 1);
  expect(ordinary.length).toBeGreaterThan(0);
  expect(rows.every(({ data }) => !("abilityTextEs" in data))).toBe(true);
  expect(
    local.cards.filter(
      (c) =>
        c.behavior.length ||
        Object.keys(c.rules).some((k) => k !== "cardNameKey"),
    ),
  ).toHaveLength(rows.length - ordinary.length);
  const altered = rows.map((row) =>
    row.data.printingNumber === "001"
      ? { ...row, data: { ...row.data, ordinary: 1 } }
      : row,
  );
  expect(() => packElReto(altered)).toThrow(/Invalid ordinary/);
  const declined = rows.map((row) =>
    row.data.printingNumber === "001"
      ? {
          ...row,
          data: {
            ...row.data,
            behavior: undefined,
            rules: undefined,
            deferredReason: "Unavailable",
          },
        }
      : row,
  );
  const restricted = packElReto(declined);
  expect(restricted.deferred).toHaveLength(1);
  const pool = restricted.cards.flatMap((c) =>
    c.behavior.flatMap((a) =>
      a.operations.flatMap((o) => o.publicNamePool ?? []),
    ),
  );
  expect(pool).toHaveLength(173);
  expect(pool.some((c) => c.key === "odin")).toBe(false);
});
