import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "364",
  name: {
    en: "Yelmo Scot",
    es: "Yelmo Scot",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Yelmo Scot gana 2 a la fuerza.",
  flavorText: "Mi armadura no fallará a la hora de enfrentar mi destino.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9221,
    torSlug: "yelmo_scot",
    catalogueName: "yelmo scot",
  },
} satisfies IMyloCardEntry;
