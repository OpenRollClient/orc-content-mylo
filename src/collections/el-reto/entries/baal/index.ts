import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Baal",
    es: "Baal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["Totem", "Weapon"],
          },
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
          optional: 1,
          requireBanished: 1,
          condition: { kind: "max-zone-count", zones: ["Hand"], count: 3, side: "own" },
        },
      ],
    },
  ],
  source: {
    legacyId: "baal_el_reto",
    catalogueName: "BAAL",
  },
} satisfies IMyloLocalCardEntry;
