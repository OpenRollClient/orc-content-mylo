import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Night Courier of Sootmarket",
    es: "Mensajera nocturna de Mercahollín",
    de: "Nachtkurierin von Rußmarkt",
    fr: "Messagère de nuit de Marché de Suie",
    zh: "煤烟集的夜行信使",
    jp: "煤の市の夜の急使",
  },
  flavor: {
    en: "Timetables sell for more than rubies. The seal must reach dawn intact.",
    es: "Los horarios valen más que los rubíes. El sello debe llegar intacto al alba.",
    de: "Fahrpläne kosten mehr als Rubine. Das Siegel muss bis zum Morgen halten.",
    fr: "Les horaires valent plus que les rubis. Le sceau doit rester intact jusqu’à l’aube.",
    zh: "时刻表比红宝石还贵。封蜡得完好地撑到天亮。",
    jp: "時刻表はルビーより高く売れる。夜明けまで封蝋を守り抜く。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
