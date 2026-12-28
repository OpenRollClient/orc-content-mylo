import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Lens Grinder of Nightwell",
    es: "Pulidora de lentes de Pozonoche",
    de: "Linsenschleiferin von Nachtbrunn",
    fr: "Polisseuse de lentilles de Puits-de-Nuit",
    zh: "夜井的磨镜师",
    jp: "夜の井戸のレンズ磨き職人",
  },
  flavor: {
    en: "Stars shine in the well at noon. She polishes glass with powdered stardust.",
    es: "Las estrellas brillan en el pozo a mediodía. Pule el vidrio con polvo de estrellas.",
    de: "Mittags leuchten Sterne im Brunnen. Sie poliert Glas mit Sternenstaub.",
    fr: "À midi, des étoiles brillent dans le puits. Elle polit le verre à la poussière d’étoiles.",
    zh: "正午，井中仍有星光。她用星尘打磨玻璃。",
    jp: "真昼でも井戸の中に星が光る。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
