import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "La Quimera",
    es: "La Quimera",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder", "mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "look-and-reorder", amount: 3, fromZones: "castle", placement: "castle-top" },
        { kind: "mill-opponent", amount: 1 },
      ],
      optional: 1,
    },
  ],
  source: {
    legacyId: "la_quimera_el_reto",
    catalogueName: "LA QUIMERA",
  },
} satisfies IMyloLocalCardEntry;
