import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Court Astronomer of Dawnscar",
    es: "Astrónoma de la corte de Cicatriz del Alba",
    de: "Hofastronomin von Morgennarbe",
    fr: "Astronome de cour de Cicatrice du Jour",
    zh: "晓痕谷的宫廷天文学家",
    jp: "暁の傷跡の宮廷天文官",
  },
  flavor: {
    en: "The crater still glows before sunrise. She dates each chart a year ahead.",
    es: "El cráter aún brilla antes del amanecer. Fecha cada mapa con un año de adelanto.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Le cratère luit encore avant l’aube. Elle date chaque carte un an à l’avance.",
    zh: "日出前，陨坑仍泛着微光。她在每张星图上都写下明年的日期。",
    jp: "日の出前には今も隕石孔が光る。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
