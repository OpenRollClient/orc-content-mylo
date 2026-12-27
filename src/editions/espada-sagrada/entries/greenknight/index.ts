import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Green Knight",
    es: "Caballero Verde",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Gain 1 Force per Gold you have in play."],
  abilityTextEs: "Gana + 1 a la fuerza, por cada oro que tengas en juego.",
  flavorText:
    "Mil canciones a escuchado, mil súplicas se han entonado frente a él, pero ningún caballero a sido capaz de hacerle frente.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-gold-in-play",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1379,
    torSlug: "greenknight",
    catalogueName: "greenknight",
    unityArtworkId: 503,
  },
} satisfies IMyloCardEntry;
