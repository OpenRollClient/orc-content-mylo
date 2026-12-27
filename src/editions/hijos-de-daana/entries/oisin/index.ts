import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Oisin",
    es: "Oisin",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Por cada Aliado de raza Héroe que tengas en juego, Oisin gana 1 a la fuerza.",
  flavorText:
    "Un poeta y guerrero, hijo del gran Finn, sus aventuras serán comparables a la de los grandes héroes de sus ancestros.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "hero",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9038,
    torSlug: "oisin",
    catalogueName: "oisin",
  },
} satisfies IMyloCardEntry;
