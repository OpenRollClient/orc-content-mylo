import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Green Binding of Hazelcross",
    es: "Lazo verde de Cruceavellano",
    de: "Grüner Bund von Haselkreuz",
    fr: "Lien vert de Croix-Noisette",
    zh: "榛木关的青藤之契",
    jp: "榛の辻の緑の契り",
  },
  flavor: {
    en: "Two roads cross on a living branch. Two trunks share a single vein.",
    es: "Dos caminos se cruzan en una rama viva. Dos troncos comparten una sola vena.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Zwei Stämme teilen sich eine Ader.",
    fr: "Deux chemins se croisent sur une branche vivante. Deux troncs partagent une seule veine.",
    zh: "两条路在活树枝上交会。两棵树共用一条脉络。",
    jp: "生きた枝の上で二つの道が交わる。二本の幹に一本の脈が通う。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
