import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Lens Grinder of Dawnscar",
    es: "Pulidora de lentes de Cicatriz del Alba",
    de: "Linsenschleiferin von Morgennarbe",
    fr: "Polisseuse de lentilles de Cicatrice du Jour",
    zh: "晓痕谷的磨镜师",
    jp: "暁の傷跡のレンズ磨き職人",
  },
  flavor: {
    en: "The crater still glows before sunrise. She polishes glass with powdered stardust.",
    es: "El cráter aún brilla antes del amanecer. Pule el vidrio con polvo de estrellas.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Sie poliert Glas mit Sternenstaub.",
    fr: "Le cratère luit encore avant l’aube. Elle polit le verre à la poussière d’étoiles.",
    zh: "日出前，陨坑仍泛着微光。她用星尘打磨玻璃。",
    jp: "日の出前には今も隕石孔が光る。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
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
