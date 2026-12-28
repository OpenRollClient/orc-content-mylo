import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Kraken",
    es: "Kraken",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "The attacking ally gains one Force through the end of the turn.",
  ],
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "kraken_el_reto",
    catalogueName: "KRAKEN",
  },
} satisfies IMyloLocalCardEntry;
