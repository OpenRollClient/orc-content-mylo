import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Chain Rider of Sootmarket",
    es: "Jinete de cadenas de Mercahollín",
    de: "Kettenreiter von Rußmarkt",
    fr: "Cavalier des chaînes de Marché de Suie",
    zh: "煤烟集的链骑手",
    jp: "煤の市の鎖乗り",
  },
  flavor: {
    en: "Timetables sell for more than rubies. The safest seat swings between cars.",
    es: "Los horarios valen más que los rubíes. El asiento más seguro cuelga entre vagones.",
    de: "Fahrpläne kosten mehr als Rubine. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Les horaires valent plus que les rubis. Le siège le plus sûr se balance entre les wagons.",
    zh: "时刻表比红宝石还贵。最安全的座位悬在车厢之间。",
    jp: "時刻表はルビーより高く売れる。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
