import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Signal Tender of Sootmarket",
    es: "Guardavía de Mercahollín",
    de: "Signalwärter von Rußmarkt",
    fr: "Garde-signaux de Marché de Suie",
    zh: "煤烟集的信号员",
    jp: "煤の市の信号係",
  },
  flavor: {
    en: "Timetables sell for more than rubies. A red scarf can halt a freight train.",
    es: "Los horarios valen más que los rubíes. Un pañuelo rojo puede detener un tren de carga.",
    de: "Fahrpläne kosten mehr als Rubine. Ein rotes Tuch kann einen Güterzug stoppen.",
    fr: "Les horaires valent plus que les rubis. Un foulard rouge peut arrêter un train de marchandises.",
    zh: "时刻表比红宝石还贵。一条红巾就能拦下一列货车。",
    jp: "時刻表はルビーより高く売れる。赤い布一枚で貨物列車も止まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
