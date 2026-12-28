import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Ash Mirage of Sootmarket",
    es: "Espejismo de ceniza de Mercahollín",
    de: "Aschenbild von Rußmarkt",
    fr: "Mirage de cendre de Marché de Suie",
    zh: "煤烟集的灰烬幻术",
    jp: "煤の市の灰の蜃気楼",
  },
  flavor: {
    en: "Timetables sell for more than rubies. Two trains share a single shadow.",
    es: "Los horarios valen más que los rubíes. Dos trenes comparten una sombra.",
    de: "Fahrpläne kosten mehr als Rubine. Zwei Züge teilen sich einen Schatten.",
    fr: "Les horaires valent plus que les rubis. Deux trains partagent une seule ombre.",
    zh: "时刻表比红宝石还贵。两列火车共用一道影子。",
    jp: "時刻表はルビーより高く売れる。二本の列車に影は一つ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
