import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Kasewats",
    es: "Kasewats",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "move-or-reorder"],
  abilityNotes: [],
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          select: 1,
          amount: 1,
          maxCount: 1,
          minCount: 0,
          exactCount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Weapon"],
            zones: ["Graveyard"],
          },
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "kasewats_el_reto",
    catalogueName: "KASEWATS",
  },
} satisfies IMyloLocalCardEntry;
