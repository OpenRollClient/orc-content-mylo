import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Basalt Hound of Sootmarket",
    es: "Sabueso de basalto de Mercahollín",
    de: "Basalthund von Rußmarkt",
    fr: "Limier de basalte de Marché de Suie",
    zh: "煤烟集的玄岩猎犬",
    jp: "煤の市の玄武岩の猟犬",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Hot pawprints cross the platform.",
    es: "Los horarios valen más que los rubíes. Huellas ardientes cruzan el andén.",
    de: "Fahrpläne kosten mehr als Rubine. Heiße Pfotenspuren queren den Bahnsteig.",
    fr: "Les horaires valent plus que les rubis. Des empreintes brûlantes traversent le quai.",
    zh: "时刻表比红宝石还贵。灼热的爪印横穿站台。",
    jp: "時刻表はルビーより高く売れる。熱い足跡がホームを横切る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
