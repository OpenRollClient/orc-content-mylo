import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Perseo",
    es: "Perseo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [
    "Mythos treats Medusas as the plural of Medusa (076). Only opposing Medusa and Sirenas (037) lose their abilities while this aura is active.",
  ],
  rules: {
    auras: [
      {
        side: "opposing",
        kindFlags: ["Ally"],
        cardNameKey: "medusa",
        suppress: 1,
      },
      {
        side: "opposing",
        kindFlags: ["Ally"],
        cardNameKey: "sirenas",
        suppress: 1,
      },
    ],
  },
  source: {
    legacyId: "perseo_el_reto",
    catalogueName: "PERSEO",
  },
} satisfies IMyloLocalCardEntry;
