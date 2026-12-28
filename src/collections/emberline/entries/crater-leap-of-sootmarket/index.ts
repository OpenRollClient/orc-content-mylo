import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Crater Leap of Sootmarket",
    es: "Salto del cráter de Mercahollín",
    de: "Kratersprung von Rußmarkt",
    fr: "Saut du cratère de Marché de Suie",
    zh: "煤烟集的越火口术",
    jp: "煤の市の火口越え",
  },
  flavor: {
    en: "Timetables sell for more than rubies. For one heartbeat, the wheels fly.",
    es: "Los horarios valen más que los rubíes. Por un instante, las ruedas vuelan.",
    de: "Fahrpläne kosten mehr als Rubine. Einen Herzschlag lang fliegen die Räder.",
    fr: "Les horaires valent plus que les rubis. Le temps d’un battement, les roues volent.",
    zh: "时刻表比红宝石还贵。一瞬间，车轮腾空而起。",
    jp: "時刻表はルビーより高く売れる。心臓が一度打つ間、車輪は空を飛ぶ。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
