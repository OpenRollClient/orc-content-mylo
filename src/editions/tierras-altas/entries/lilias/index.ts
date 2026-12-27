import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "301",
  name: {
    en: "Lilias",
    es: "Lilias",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Lilias porta un Arma, tus Aliados de Raza Defensor son Indestructibles.",
  flavorText:
    "Una joven escocesa espera por su esposo, aunque sabe que no volverá. Si alguien debe defender la villa, entonces ella será tan hombre como su amado.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "defender",
        condition: {
          kind: "has-attached-weapon",
          count: 1,
        },
        cardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9158,
    torSlug: "lilias",
    catalogueName: "lilias",
  },
} satisfies IMyloCardEntry;
