import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Coal Stoker of Redspan",
    es: "Fogonero de Puente Rojo",
    de: "Heizer von Rotbrück",
    fr: "Chauffeur de locomotive de Pont-Rouge",
    zh: "赤桥的司炉工",
    jp: "赤橋の機関助士",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Every shovelful buys another mile.",
    es: "La lava fluye bajo los durmientes. Cada palada compra un kilómetro más.",
    de: "Unter den Schwellen fließt Lava. Jede Schaufel bringt den Zug weiter.",
    fr: "La lave coule sous les traverses. Chaque pelletée gagne un kilomètre.",
    zh: "岩浆在枕木下流淌。每一铲煤都能多跑一程。",
    jp: "枕木の下を溶岩が流れる。石炭をひとすくい、また一里進む。",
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
