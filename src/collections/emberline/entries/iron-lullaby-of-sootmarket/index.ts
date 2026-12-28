import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Iron Lullaby of Sootmarket",
    es: "Arrullo de hierro de Mercahollín",
    de: "Eisernes Wiegenlied von Rußmarkt",
    fr: "Berceuse de fer de Marché de Suie",
    zh: "煤烟集的铁之摇篮曲",
    jp: "煤の市の鉄の子守歌",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Even the rivets fall silent.",
    es: "Los horarios valen más que los rubíes. Hasta los remaches callan.",
    de: "Fahrpläne kosten mehr als Rubine. Selbst die Nieten verstummen.",
    fr: "Les horaires valent plus que les rubis. Même les rivets se taisent.",
    zh: "时刻表比红宝石还贵。连铆钉也安静下来。",
    jp: "時刻表はルビーより高く売れる。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
