import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Court Astronomer of Moonrift",
    es: "Astrónoma de la corte de Grietaluna",
    de: "Hofastronomin von Mondspalt",
    fr: "Astronome de cour de Faille-Lune",
    zh: "月隙峡的宫廷天文学家",
    jp: "月裂きの峡谷の宮廷天文官",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. She dates each chart a year ahead.",
    es: "Media cúpula cuelga sobre el barranco. Fecha cada mapa con un año de adelanto.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Une demi-coupole surplombe le ravin. Elle date chaque carte un an à l’avance.",
    zh: "半座穹顶悬在深谷上方。她在每张星图上都写下明年的日期。",
    jp: "谷の上に半壊した丸屋根が張り出す。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
