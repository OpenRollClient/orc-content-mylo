import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Coal Stoker of Cinder Junction",
    es: "Fogonero de Cruce Ceniza",
    de: "Heizer von Aschenkreuz",
    fr: "Chauffeur de locomotive de Croisée des Cendres",
    zh: "灰烬枢纽的司炉工",
    jp: "灰の分岐点の機関助士",
  },
  flavor: {
    en: "Three rails vanish into black snow. Every shovelful buys another mile.",
    es: "Tres rieles se pierden en la nieve negra. Cada palada compra un kilómetro más.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Jede Schaufel bringt den Zug weiter.",
    fr: "Trois rails disparaissent sous la neige noire. Chaque pelletée gagne un kilomètre.",
    zh: "三条铁轨消失在黑雪中。每一铲煤都能多跑一程。",
    jp: "三本のレールが黒い雪に消える。石炭をひとすくい、また一里進む。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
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
