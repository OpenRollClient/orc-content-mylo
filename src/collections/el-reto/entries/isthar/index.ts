import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Isthar",
    es: "Isthar",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Only a surviving attacker returns at the close of combat."],
  behavior: [
    {
      trigger: "combat-end",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Attack"],
          toZone: "hand",
        },
      ],
      condition: {
        kind: "source-attacked",
      },
    },
  ],
  source: {
    legacyId: "isthar_el_reto",
    catalogueName: "ISTHAR",
  },
} satisfies IMyloLocalCardEntry;
