import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Coal Stoker of Thunder Depot",
    es: "Fogonero de Patio Trueno",
    de: "Heizer von Donnerhof",
    fr: "Chauffeur de locomotive de Gare-Tonnerre",
    zh: "雷鸣车场的司炉工",
    jp: "雷鳴車庫の機関助士",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Every shovelful buys another mile.",
    es: "El estruendo se adelanta al primer tren. Cada palada compra un kilómetro más.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Jede Schaufel bringt den Zug weiter.",
    fr: "Le grondement précède de loin le premier train. Chaque pelletée gagne un kilomètre.",
    zh: "头班车未到，轰鸣早已响起。每一铲煤都能多跑一程。",
    jp: "始発のはるか前から地鳴りがする。石炭をひとすくい、また一里進む。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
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
          amount: 1,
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
