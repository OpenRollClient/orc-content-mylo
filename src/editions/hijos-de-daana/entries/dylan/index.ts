import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Dylan",
    es: "Dylan",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Dylan esté en juego todos los Aliados pierden 1 a la fuerza.",
  flavorText:
    "Suyos son las olas y los vientos, la tristeza llena su alma y la soledad su corazón.",
  rules: {
    forceModifiers: [
      {
        condition: "all-allies",
        amount: -1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8939,
    torSlug: "dylan",
    catalogueName: "dylan",
  },
} satisfies IMyloCardEntry;
