import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Sir Galahad",
    es: "Sir Galahad",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "In Mythos, Sir Galahad begins without a lineage. His bonus applies while a rule such as Kordrag grants him Knight.",
  ],
  rules: {
    auras: [
      {
        side: "own",
        selfOnly: 1,
        lineage: "knight",
        forceDelta: 1,
      },
    ],
  },
  source: {
    legacyId: "sir_galahad_el_reto",
    catalogueName: "SIR GALAHAD",
  },
} satisfies IMyloLocalCardEntry;
