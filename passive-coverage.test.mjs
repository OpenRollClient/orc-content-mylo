import { expect, test } from "bun:test";

import { loadEntries, packEdition } from "./build.mjs";
import {
  EMyloDuelCardFlags,
  EMyloDuelCardKindFlags,
  EMyloDuelZoneFlags,
  EMyloDuelForceModifierFlags,
  EMyloDuelProtectionFlags,
} from "./src/rules.ts";
import { EMyloPrintedKeywordFlags } from "./src/types.ts";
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
  const { data: current, pack } = printing(21, "pepi-l");
  expect(pack().behavior.map((ability) => ability.trigger)).toEqual(["enter", "block"]);
  // Preserve the archival prose-only validation case independently of the rework.
  const { rules, behavior, ...printed } = current;
  const data = {
    ...printed,
    flavorOnly: 1,
    printedKeywords: [],
    abilityFamilies: [],
    abilityNotes: [],
  };
  const { flavorOnly, ...unmarked } = data;
  const packed = pack(data);
  expect(packed.abilityTextEs).toBe(data.abilityTextEs);
  expect(packed).not.toHaveProperty("flavorOnly");
  expect(packed.behavior).toEqual([]);
  expect(() => pack(unmarked)).toThrow(/pepi-l/);
  expect(() => pack({ ...data, rules: { flags: ["Unblockable"] } })).toThrow(/pepi-l/);
  expect(() => pack({ ...data, abilityFamilies: ["draw"] })).toThrow(/pepi-l/);
});

test("a play condition is executable even with no follow-up operation", () => {
  const { pack } = printing(45, "bodach");
  expect(pack().behavior[0]).toMatchObject({
    trigger: "enter",
    condition: { kind: "min-zone-count", count: 5, side: "own" },
  });
});

test("Bronze Dragon retains its controller's choice of mandatory blocker", () => {
  const { rules } = printing(19, "dragon-de-bronce").pack();
  expect(rules.flags & EMyloDuelCardFlags.Challenger).toBeTruthy();
  expect(rules.combat.attackerChoosesBlocker).toBe(1);
});

test("Mordred attacks on entry and picks one opposing defending Ally at declaration", () => {
  const { pack, data } = printing(19, "mordred");
  const card = pack();
  expect(card).toMatchObject({
    id: "mylo-019-031-mordred",
    abilityTextEs: data.abilityTextEs,
    cost: 3,
    force: 3,
    lineage: "faerie",
    printedKeywords: EMyloPrintedKeywordFlags.Fury,
    rules: { flags: EMyloDuelCardFlags.AttackOnEntry },
    behavior: [
      {
        trigger: "attack",
        goldCost: 0,
        operations: [
          {
            kind: "force-block",
            amount: 1,
            select: 1,
            target: {
              side: "opposing",
              area: "single",
              kindFlags: EMyloDuelCardKindFlags.Ally,
              zones: EMyloDuelZoneFlags.Defense,
            },
          },
        ],
      },
    ],
  });
  expect(card.rules.combat?.attackerChoosesBlocker).toBeUndefined();
  expect(card.facets.keywordFlags).toBe(EMyloPrintedKeywordFlags.Fury);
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

test("Water Dragon grants only other friendly Dragons ongoing protection from enemy Talismans", () => {
  const card = printing(19, "dragon-del-agua").pack();
  expect([card.cost, card.force]).toEqual([5, 5]);
  expect(card.rules.flags & EMyloDuelCardFlags.Unblockable).toBeTruthy();
  expect(card.behavior).toEqual([]);
  expect(card.rules.forceModifiers).toEqual([
    {
      condition: "other-own-lineage",
      lineage: "dragon",
      amount: 0,
      grantedProtectionFlags: EMyloDuelProtectionFlags.ImmuneOpposingTalismans,
    },
  ]);
});

test("Talsoi trades one or two own Goblins for one turn of Force and evasion", () => {
  const card = printing(19, "talsoi").pack();
  expect(card).toMatchObject({
    cost: 2,
    force: 2,
    lineage: "faerie",
    behavior: [
      {
        trigger: "activate",
        condition: { kind: "during-vigil" },
        usesPerTurn: 1,
        operations: [
          {
            kind: "move-card",
            asCost: 1,
            select: 1,
            minCount: 1,
            maxCount: 2,
            fromZones: EMyloDuelZoneFlags.Graveyard,
            target: { side: "own", cardNameKey: "goblin" },
            toZone: "castle",
            placement: "castle-shuffle",
          },
          { kind: "increase-own-force", amount: 1, duration: "turn" },
          {
            kind: "grant-flags",
            cardFlags: EMyloDuelCardFlags.Unblockable,
            duration: "turn",
          },
        ],
      },
    ],
  });
  expect(card.rules?.forceModifiers).toBeUndefined();
});

test("Sir Gareth discounts only Weapons being equipped to him", () => {
  const card = printing(19, "sir-gareth").pack();
  expect([card.cost, card.force]).toEqual([2, 2]);
  expect(card.rules.flags & EMyloDuelCardFlags.Unblockable).toBeTruthy();
  expect(card.rules.flags & EMyloDuelCardFlags.UnlimitedWeapons).toBeTruthy();
  expect(card.rules.costModifiers).toEqual([
    {
      side: "own",
      kindFlags: EMyloDuelCardKindFlags.Weapon,
      lineage: "none",
      amount: -1,
      equippingSource: 1,
    },
  ]);
});
