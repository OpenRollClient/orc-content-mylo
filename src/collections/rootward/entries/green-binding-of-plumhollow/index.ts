import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Green Binding of Plumhollow",
    es: "Lazo verde de Ciruelabaja",
    de: "Grüner Bund von Pflaumengrund",
    fr: "Lien vert de Valprune",
    zh: "梅谷的青藤之契",
    jp: "梅の谷の緑の契り",
  },
  flavor: {
    en: "A single plum tree shades the market. Two trunks share a single vein.",
    es: "Un solo ciruelo da sombra al mercado. Dos troncos comparten una sola vena.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Zwei Stämme teilen sich eine Ader.",
    fr: "Un seul prunier ombrage le marché. Deux troncs partagent une seule veine.",
    zh: "一株梅树为整座集市遮阴。两棵树共用一条脉络。",
    jp: "一本の梅の木が市場をすっぽり覆う。二本の幹に一本の脈が通う。",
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
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
