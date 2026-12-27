import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Guerreras Britanicas",
    es: "Guerreras Britanicas",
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
    "Por cada Aliado de raza Defensor que tengas en juego, Guerreras Británicas gana 1 a la fuerza.",
  flavorText:
    "Si la pureza y la guerra tuviesen una sola cara, ellas se la darían.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "defender",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9042,
    torSlug: "guerreras_britanicas",
    catalogueName: "guerreras britanicas",
  },
} satisfies IMyloCardEntry;
