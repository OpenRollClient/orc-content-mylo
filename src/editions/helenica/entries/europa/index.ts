import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Europa",
    es: "Europa",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Hellenic anniversary #162. While a friendly Ally costs at least three, gain one Force regardless of how many qualify.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes El Gran Zeus en juego, Europa gana 1 a la fuerza hasta el final del turno.",
  flavorText: "La hermosa hija de Fénix, es seducida por el apasionado Zeus.",
  rules: {
    forceModifiers: [
      {
        condition: "self-if-controls-kind",
        kindFlags: ["Ally"],
        minCost: 3,
        amount: 1,
        lineage: "none",
      },
    ],
  },
  source: {
    recordId: 1593,
    torSlug: "europa",
    catalogueName: "europa",
  },
} satisfies IMyloCardEntry;
