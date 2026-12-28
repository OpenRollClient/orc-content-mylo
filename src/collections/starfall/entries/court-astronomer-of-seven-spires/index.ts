import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Court Astronomer of Seven Spires",
    es: "Astrónoma de la corte de Siete Agujas",
    de: "Hofastronomin von Siebenspitz",
    fr: "Astronome de cour de Sept-Flèches",
    zh: "七尖塔的宫廷天文学家",
    jp: "七つの尖塔の宮廷天文官",
  },
  flavor: {
    en: "Only six shadows cross the plaza. She dates each chart a year ahead.",
    es: "Solo seis sombras cruzan la plaza. Fecha cada mapa con un año de adelanto.",
    de: "Nur sechs Schatten wandern über den Platz. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Six ombres seulement traversent la place. Elle date chaque carte un an à l’avance.",
    zh: "广场上只掠过六道影子。她在每张星图上都写下明年的日期。",
    jp: "広場を横切る影は六つしかない。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
