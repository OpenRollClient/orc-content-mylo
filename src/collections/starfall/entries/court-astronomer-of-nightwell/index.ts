import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Court Astronomer of Nightwell",
    es: "Astrónoma de la corte de Pozonoche",
    de: "Hofastronomin von Nachtbrunn",
    fr: "Astronome de cour de Puits-de-Nuit",
    zh: "夜井的宫廷天文学家",
    jp: "夜の井戸の宮廷天文官",
  },
  flavor: {
    en: "Stars shine in the well at noon. She dates each chart a year ahead.",
    es: "Las estrellas brillan en el pozo a mediodía. Fecha cada mapa con un año de adelanto.",
    de: "Mittags leuchten Sterne im Brunnen. Sie datiert jede Karte ein Jahr voraus.",
    fr: "À midi, des étoiles brillent dans le puits. Elle date chaque carte un an à l’avance.",
    zh: "正午，井中仍有星光。她在每张星图上都写下明年的日期。",
    jp: "真昼でも井戸の中に星が光る。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
