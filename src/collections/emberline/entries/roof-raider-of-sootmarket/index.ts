import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Roof Raider of Sootmarket",
    es: "Asaltante de techos de Mercahollín",
    de: "Dachräuber von Rußmarkt",
    fr: "Pillard des toits de Marché de Suie",
    zh: "煤烟集的车顶劫匪",
    jp: "煤の市の屋根上の強盗",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Boots drum above the mail car.",
    es: "Los horarios valen más que los rubíes. Resuenan botas sobre el vagón postal.",
    de: "Fahrpläne kosten mehr als Rubine. Stiefel trommeln auf dem Postwagen.",
    fr: "Les horaires valent plus que les rubis. Des bottes martèlent le toit du wagon postal.",
    zh: "时刻表比红宝石还贵。靴声在邮车顶上咚咚作响。",
    jp: "時刻表はルビーより高く売れる。郵便車の屋根で靴音が響く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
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
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
