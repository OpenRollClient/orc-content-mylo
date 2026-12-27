import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Alesia",
    es: "Alesia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Alesia esté en juego, tus Aliados de raza Defensor y Desafiante ganan 1 a la fuerza.",
  flavorText:
    "En esta ciudad se librará la última batalla de un héroe, que la dama Epona derrame lágrimas de alegría por el valor de un hombre.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "defender",
      },
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "challenger",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9076,
    torSlug: "alesia",
    catalogueName: "alesia",
  },
} satisfies IMyloCardEntry;
