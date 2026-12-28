import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Court Astronomer of Brassfall",
    es: "Astrónoma de la corte de Salto de Latón",
    de: "Hofastronomin von Messingfall",
    fr: "Astronome de cour de Chute-de-Laiton",
    zh: "黄铜瀑的宫廷天文学家",
    jp: "真鍮の滝の宮廷天文官",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. She dates each chart a year ahead.",
    es: "Engranajes rotos atascan la cascada. Fecha cada mapa con un año de adelanto.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Des rouages brisés obstruent la cascade. Elle date chaque carte un an à l’avance.",
    zh: "破碎的齿轮堵住了瀑布。她在每张星图上都写下明年的日期。",
    jp: "壊れた歯車が滝の流れをせき止める。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
