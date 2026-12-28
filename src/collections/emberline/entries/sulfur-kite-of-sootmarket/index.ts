import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Sulfur Kite of Sootmarket",
    es: "Milano de azufre de Mercahollín",
    de: "Schwefelmilan von Rußmarkt",
    fr: "Milan de soufre de Marché de Suie",
    zh: "煤烟集的硫磺鸢",
    jp: "煤の市の硫黄トビ",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Yellow wings circle the smokestacks.",
    es: "Los horarios valen más que los rubíes. Alas amarillas rodean las chimeneas.",
    de: "Fahrpläne kosten mehr als Rubine. Gelbe Flügel kreisen um die Schornsteine.",
    fr: "Les horaires valent plus que les rubis. Des ailes jaunes tournent autour des cheminées.",
    zh: "时刻表比红宝石还贵。黄色双翼盘旋在烟囱上方。",
    jp: "時刻表はルビーより高く売れる。黄色い翼が煙突の周りを舞う。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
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
        condition: "other-own-lineage",
        lineage: "challenger",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
