import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Coal Stoker of Kilnspire",
    es: "Fogonero de Torrefuego",
    de: "Heizer von Ofenturm",
    fr: "Chauffeur de locomotive de Tour-Fournaise",
    zh: "窑塔的司炉工",
    jp: "窯の塔の機関助士",
  },
  flavor: {
    en: "The bricks still glow at midnight. Every shovelful buys another mile.",
    es: "Los ladrillos aún brillan a medianoche. Cada palada compra un kilómetro más.",
    de: "Um Mitternacht glühen die Ziegel noch. Jede Schaufel bringt den Zug weiter.",
    fr: "Les briques rougeoient encore à minuit. Chaque pelletée gagne un kilomètre.",
    zh: "午夜时砖块仍泛着红光。每一铲煤都能多跑一程。",
    jp: "真夜中も煉瓦は赤く光る。石炭をひとすくい、また一里進む。",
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
          amount: 1,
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
