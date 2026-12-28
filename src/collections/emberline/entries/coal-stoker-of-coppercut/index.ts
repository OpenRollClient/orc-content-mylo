import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Coal Stoker of Coppercut",
    es: "Fogonero de Tajo Cobre",
    de: "Heizer von Kupferklamm",
    fr: "Chauffeur de locomotive de Faille de Cuivre",
    zh: "铜峡的司炉工",
    jp: "銅の峡谷の機関助士",
  },
  flavor: {
    en: "Whistles echo for miles. Every shovelful buys another mile.",
    es: "Los silbatos resuenan a kilómetros. Cada palada compra un kilómetro más.",
    de: "Die Pfiffe hallen kilometerweit. Jede Schaufel bringt den Zug weiter.",
    fr: "Les sifflets résonnent à des kilomètres. Chaque pelletée gagne un kilomètre.",
    zh: "汽笛声回荡数里。每一铲煤都能多跑一程。",
    jp: "汽笛がはるか遠くまで響く。石炭をひとすくい、また一里進む。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
