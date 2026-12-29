import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Sir Gawain",
    es: "Sir Gawain",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "knight",
        cardFlags: ["AttackOnEntry"],
      },
    ],
  },
  abilityNotes: [],
  source: {
    legacyId: "sir_gawain_el_reto",
    catalogueName: "SIR GAWAIN",
  },
} satisfies IMyloLocalCardEntry;
