import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Kiln Keeper of Sootmarket",
    es: "Guardián del horno de Mercahollín",
    de: "Ofenhüter von Rußmarkt",
    fr: "Gardien du four de Marché de Suie",
    zh: "煤烟集的守窑人",
    jp: "煤の市の窯番",
  },
  flavor: {
    en: "Timetables sell for more than rubies. A blue flame means good clay.",
    es: "Los horarios valen más que los rubíes. La llama azul anuncia buena arcilla.",
    de: "Fahrpläne kosten mehr als Rubine. Blaue Flammen verraten guten Ton.",
    fr: "Les horaires valent plus que les rubis. Une flamme bleue annonce une bonne argile.",
    zh: "时刻表比红宝石还贵。蓝色火苗是好陶土的兆头。",
    jp: "時刻表はルビーより高く売れる。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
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
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
