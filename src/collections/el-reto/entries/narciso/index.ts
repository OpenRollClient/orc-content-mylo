import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Narciso",
    es: "Narciso",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "At declaration, the controller must have more cards in hand than the opposing player.",
  ],
  rules: {
    attackGate: {
      condition: "require-hand-advantage",
      lineage: "none",
    },
  },
  source: {
    legacyId: "narciso_el_reto",
    catalogueName: "NARCISO",
  },
} satisfies IMyloLocalCardEntry;
