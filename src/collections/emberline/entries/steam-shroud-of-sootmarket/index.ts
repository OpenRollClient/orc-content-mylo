import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Steam Shroud of Sootmarket",
    es: "Manto de vapor de Mercahollín",
    de: "Dampfmantel von Rußmarkt",
    fr: "Chape de vapeur de Marché de Suie",
    zh: "煤烟集的蒸汽帷幕",
    jp: "煤の市の蒸気の帳",
  },
  flavor: {
    en: "Timetables sell for more than rubies. White clouds swallow the lanterns.",
    es: "Los horarios valen más que los rubíes. Nubes blancas devoran los faroles.",
    de: "Fahrpläne kosten mehr als Rubine. Weiße Wolken verschlucken die Laternen.",
    fr: "Les horaires valent plus que les rubis. Des nuages blancs avalent les lanternes.",
    zh: "时刻表比红宝石还贵。白云吞没了灯火。",
    jp: "時刻表はルビーより高く売れる。白い雲が灯をのみ込む。",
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
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
