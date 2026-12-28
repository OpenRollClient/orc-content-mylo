import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Coal Stoker of Firemouth",
    es: "Fogonero de Bocafuego",
    de: "Heizer von Feuerschlund",
    fr: "Chauffeur de locomotive de Gueule-de-Feu",
    zh: "火喉口的司炉工",
    jp: "火吹き口の機関助士",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Every shovelful buys another mile.",
    es: "La montaña respira por rejillas de hierro. Cada palada compra un kilómetro más.",
    de: "Der Berg atmet durch Eisengitter. Jede Schaufel bringt den Zug weiter.",
    fr: "La montagne respire à travers des grilles de fer. Chaque pelletée gagne un kilomètre.",
    zh: "山峦透过铁栅呼吸。每一铲煤都能多跑一程。",
    jp: "山が鉄格子越しに息をする。石炭をひとすくい、また一里進む。",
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
