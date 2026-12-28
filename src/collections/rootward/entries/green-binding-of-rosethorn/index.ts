import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Green Binding of Rosethorn",
    es: "Lazo verde de Rosalzarza",
    de: "Grüner Bund von Rosendorn",
    fr: "Lien vert de Roncefleur",
    zh: "蔷棘堡的青藤之契",
    jp: "茨の砦の緑の契り",
  },
  flavor: {
    en: "The watchtower blooms in winter. Two trunks share a single vein.",
    es: "La atalaya florece en invierno. Dos troncos comparten una sola vena.",
    de: "Der Wachturm blüht im Winter. Zwei Stämme teilen sich eine Ader.",
    fr: "La tour de guet fleurit en hiver. Deux troncs partagent une seule veine.",
    zh: "望楼在严冬开花。两棵树共用一条脉络。",
    jp: "冬になると物見塔に花が咲く。二本の幹に一本の脈が通う。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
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
