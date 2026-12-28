import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Coalheart Idol of Sootmarket",
    es: "Ídolo de corazón de carbón de Mercahollín",
    de: "Kohlenherzidol von Rußmarkt",
    fr: "Idole au cœur de charbon de Marché de Suie",
    zh: "煤烟集的炭心神像",
    jp: "煤の市の炭心の神像",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Its chest glows before an eruption.",
    es: "Los horarios valen más que los rubíes. Su pecho brilla antes de cada erupción.",
    de: "Fahrpläne kosten mehr als Rubine. Vor jedem Ausbruch glüht seine Brust.",
    fr: "Les horaires valent plus que les rubis. Sa poitrine rougeoie avant chaque éruption.",
    zh: "时刻表比红宝石还贵。每次火山喷发前，神像胸口都会发亮。",
    jp: "時刻表はルビーより高く売れる。噴火の前には胸が赤く光る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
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
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
