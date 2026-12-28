import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Court Astronomer of Glasspeak",
    es: "Astrónoma de la corte de Picocristal",
    de: "Hofastronomin von Glasgipfel",
    fr: "Astronome de cour de Pic-de-Verre",
    zh: "琉璃峰的宫廷天文学家",
    jp: "硝子峰の宮廷天文官",
  },
  flavor: {
    en: "The summit was once a lens. She dates each chart a year ahead.",
    es: "La cima fue una lente. Fecha cada mapa con un año de adelanto.",
    de: "Der Gipfel war einst eine Linse. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Le sommet était jadis une lentille. Elle date chaque carte un an à l’avance.",
    zh: "山巅曾是一枚透镜。她在每张星图上都写下明年的日期。",
    jp: "山頂はかつて一枚のレンズだった。どの星図にも一年先の日付を記す。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
