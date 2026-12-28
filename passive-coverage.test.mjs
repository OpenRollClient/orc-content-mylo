import { expect, test } from "bun:test";

import { loadEntries, packEdition } from "./build.mjs";
import {
  EMyloDuelCardFlags,
  EMyloDuelForceModifierFlags,
  EMyloDuelProtectionFlags,
} from "./src/rules.ts";
import { MYLO_PRIMER_BLOQUE_EDITIONS as editions } from "./src/editions/meta.ts";

// Exercise the same JSON5 source reader, rule validator and flag compiler as a
// release. Restrict each negative case to its real printing for useful errors.
function printing(editionId, slug) {
  const edition = editions.find((item) => item.editionId === editionId);
  const { data } = loadEntries(edition).find((item) => item.slug === slug);
  const pack = (entry = data) =>
    JSON.parse(
      packEdition({ ...edition, expectedCount: 1 }, [{ slug, data: entry }]),
    ).cards[0];
  return { data, pack };
}

test("a passive cannot silently lose its rules or be replaced with a blank trigger", () => {
  const { data, pack } = printing(21, "nubia");
  const { rules, ...stripped } = data;
  expect(pack().behavior).toEqual([]);
  expect(() => pack({ ...data, behavior: [] })).toThrow(/nubia/);
  expect(() => pack({ ...data, behavior: null })).toThrow(/nubia/);
  expect(() => pack(stripped)).toThrow(/nubia/);
  expect(() => pack({ ...stripped, rules: { cardNameKey: "nubia" } })).toThrow(
    /nubia/,
  );
  expect(() =>
    pack({
      ...stripped,
      behavior: [{ trigger: "enter", goldCost: 0, operations: [] }],
    }),
  ).toThrow(/nubia/);
});

test("Nubia subtracts two from both hand limits even with Caledonia's bonus", () => {
  const decrease = printing(21, "nubia").pack().rules.auras[0];
  const increase = printing(46, "caledonia").pack().rules.auras[0];
  expect(decrease.side).toBe("any");
  expect(decrease.handSizeCap).toBeUndefined();
  expect(decrease.handSizeDelta).toBe(-2);
  expect(increase.side).toBe("any");
  expect(increase.handSizeDelta + decrease.handSizeDelta).toBe(0);
});

test("printed prose survives packing without smuggling active effects past validation", () => {
  const { data, pack } = printing(21, "pepi-l");
  const { flavorOnly, ...unmarked } = data;
  const packed = pack();
  expect(packed.abilityTextEs).toBe(data.abilityTextEs);
  expect(packed).not.toHaveProperty("flavorOnly");
  expect(packed.behavior).toEqual([]);
  expect(() => pack(unmarked)).toThrow(/pepi-l/);
  expect(() => pack({ ...data, rules: { flags: ["Unblockable"] } })).toThrow(
    /pepi-l/,
  );
  expect(() => pack({ ...data, abilityFamilies: ["draw"] })).toThrow(/pepi-l/);
});

test("a play condition is executable even with no follow-up operation", () => {
  const { pack } = printing(45, "bodach");
  expect(pack().behavior[0]).toMatchObject({
    trigger: "enter",
    condition: { kind: "min-zone-count", count: 5, side: "own" },
  });
});

test("the attacker picks the mandatory blocker for both Bronze Dragon and Mordred", () => {
  for (const slug of ["dragon-de-bronce", "mordred"]) {
    const { rules } = printing(19, slug).pack();
    expect(rules.flags & EMyloDuelCardFlags.Challenger).toBeTruthy();
    expect(rules.combat.attackerChoosesBlocker).toBe(1);
  }
});

test("Helios protects Olympians against opposing talismans while preserving friendly spells", () => {
  const { rules } = printing(20, "helios").pack();
  expect(rules.forceModifiers).toEqual([
    {
      condition: "own-lineage",
      lineage: "olympian",
      amount: 2,
      grantedProtectionFlags: EMyloDuelProtectionFlags.ImmuneOpposingTalismans,
    },
  ]);
});

test("Ofrenda grants Olympic allies its bonus only while that Gold is in reserve", () => {
  const { rules } = printing(20, "ofrenda-a-los-dioses").pack();
  const [bonus] = rules.forceModifiers;
  expect(
    bonus.flags & EMyloDuelForceModifierFlags.SourceInReserve,
  ).toBeTruthy();
  expect(bonus.lineage).toBe("olympian");
  expect(bonus.amount).toBe(1);
});
