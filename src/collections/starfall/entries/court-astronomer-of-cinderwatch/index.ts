import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Court Astronomer of Cinderwatch",
    es: "Astrónoma de la corte de Vigía Gris",
    de: "Hofastronomin von Aschenwacht",
    fr: "Astronome de cour de Guet-de-Cendre",
    zh: "烬望台的宫廷天文学家",
    jp: "灰の見張り台の宮廷天文官",
  },
  flavor: {
    en: "Ash fills the old telescope. She dates each chart a year ahead.",
    es: "La ceniza llena el viejo telescopio. Fecha cada mapa con un año de adelanto.",
    de: "Das alte Fernrohr ist voller Asche. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Le vieux télescope est plein de cendres. Elle date chaque carte un an à l’avance.",
    zh: "旧望远镜里积满了灰烬。她在每张星图上都写下明年的日期。",
    jp: "古い望遠鏡には灰が詰まっている。どの星図にも一年先の日付を記す。",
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
