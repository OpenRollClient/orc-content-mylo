import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "319",
  name: {
    en: "Dirk",
    es: "Dirk",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Dirk gana 1 a la fuerza por cada Arma en juego.",
  flavorText:
    "Clavé mi larga daga en su pecho, nada dijo simplemente suspiró. Así debe morir un traidor.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer-per-kind-in-play",
        lineage: "none",
        kindFlags: ["Weapon"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9176,
    torSlug: "dirk",
    catalogueName: "dirk",
  },
} satisfies IMyloCardEntry;
