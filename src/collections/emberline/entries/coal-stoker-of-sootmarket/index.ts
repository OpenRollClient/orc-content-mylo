import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Coal Stoker of Sootmarket",
    es: "Fogonero de Mercahollín",
    de: "Heizer von Rußmarkt",
    fr: "Chauffeur de locomotive de Marché de Suie",
    zh: "煤烟集的司炉工",
    jp: "煤の市の機関助士",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Every shovelful buys another mile.",
    es: "Los horarios valen más que los rubíes. Cada palada compra un kilómetro más.",
    de: "Fahrpläne kosten mehr als Rubine. Jede Schaufel bringt den Zug weiter.",
    fr: "Les horaires valent plus que les rubis. Chaque pelletée gagne un kilomètre.",
    zh: "时刻表比红宝石还贵。每一铲煤都能多跑一程。",
    jp: "時刻表はルビーより高く売れる。石炭をひとすくい、また一里進む。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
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
  abilityFamilies: ["generate-resource", "modify-force"],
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
