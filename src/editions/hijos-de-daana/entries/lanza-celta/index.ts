import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Lanza Celta",
    es: "Lanza Celta",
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
    "El portador de Lanza Celta gana 1 a la fuerza por cada Aliado de raza Desafiante que haya en juego.",
  flavorText:
    "Señores del consejo, les pregunto: ¿serán capaces de darle al pueblo lo que pide? Yo juro por mi lanza conseguir todo eso que ustedes han prometido.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer-per-kind-in-play",
        lineage: "challenger",
        kindFlags: ["Ally"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8993,
    torSlug: "lanza_celta",
    catalogueName: "lanza celta",
  },
} satisfies IMyloCardEntry;
