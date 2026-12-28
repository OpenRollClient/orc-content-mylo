import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Court Astronomer of Blue Meridian",
    es: "Astrónoma de la corte de Meridiano Azul",
    de: "Hofastronomin von Blaumeridian",
    fr: "Astronome de cour de Méridien Bleu",
    zh: "蓝子午线的宫廷天文学家",
    jp: "青の子午線の宮廷天文官",
  },
  flavor: {
    en: "A cobalt line divides the ruins. She dates each chart a year ahead.",
    es: "Una línea de cobalto divide las ruinas. Fecha cada mapa con un año de adelanto.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Un trait bleu cobalt divise les ruines. Elle date chaque carte un an à l’avance.",
    zh: "一道钴蓝色的线横贯废墟。她在每张星图上都写下明年的日期。",
    jp: "瑠璃色の線が廃墟を二分する。どの星図にも一年先の日付を記す。",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
