import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Green Binding of Graftford",
    es: "Lazo verde de Vadoinjerto",
    de: "Grüner Bund von Pfropffurt",
    fr: "Lien vert de Guégreffe",
    zh: "接枝渡的青藤之契",
    jp: "接ぎ木の渡しの緑の契り",
  },
  flavor: {
    en: "Old roots still remember the riverbed. Two trunks share a single vein.",
    es: "Las raíces viejas aún recuerdan el cauce. Dos troncos comparten una sola vena.",
    de: "Alte Wurzeln kennen noch das Flussbett. Zwei Stämme teilen sich eine Ader.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Deux troncs partagent une seule veine.",
    zh: "老根还记得河床的模样。两棵树共用一条脉络。",
    jp: "古い根は今も川床を覚えている。二本の幹に一本の脈が通う。",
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
