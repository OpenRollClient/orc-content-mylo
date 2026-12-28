import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Boarding Hook of Sootmarket",
    es: "Garfio de abordaje de Mercahollín",
    de: "Enterhaken von Rußmarkt",
    fr: "Grappin d’abordage de Marché de Suie",
    zh: "煤烟集的登车钩",
    jp: "煤の市の乗り込み鉤",
  },
  flavor: {
    en: "Timetables sell for more than rubies. The tip bears a hundred scratches.",
    es: "Los horarios valen más que los rubíes. La punta lleva cien arañazos.",
    de: "Fahrpläne kosten mehr als Rubine. Hundert Kratzer zieren die Spitze.",
    fr: "Les horaires valent plus que les rubis. La pointe porte cent éraflures.",
    zh: "时刻表比红宝石还贵。钩尖布满了上百道划痕。",
    jp: "時刻表はルビーより高く売れる。鉤先には百もの傷が刻まれている。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["weapon-attachment", "modify-force", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
