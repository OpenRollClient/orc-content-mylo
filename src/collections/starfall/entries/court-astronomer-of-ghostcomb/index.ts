import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Court Astronomer of Ghostcomb",
    es: "Astrónoma de la corte de Cresta Fantasma",
    de: "Hofastronomin von Geisterkamm",
    fr: "Astronome de cour de Crête Fantôme",
    zh: "幽灵岭的宫廷天文学家",
    jp: "幻の尾根の宮廷天文官",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. She dates each chart a year ahead.",
    es: "El viento silba entre torres vacías. Fecha cada mapa con un año de adelanto.",
    de: "Der Wind pfeift durch leere Türme. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Le vent siffle entre les tours désertes. Elle date chaque carte un an à l’avance.",
    zh: "风穿过一排空塔，发出长啸。她在每张星图上都写下明年的日期。",
    jp: "無人の塔の間で風がうなる。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
