import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Mother Tree of Graftford",
    es: "Árbol madre de Vadoinjerto",
    de: "Mutterbaum von Pfropffurt",
    fr: "Arbre-mère de Guégreffe",
    zh: "接枝渡的母树",
    jp: "接ぎ木の渡しの母なる樹",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The city follows its eldest root.",
    es: "Las raíces viejas aún recuerdan el cauce. La ciudad sigue a su raíz más antigua.",
    de: "Alte Wurzeln kennen noch das Flussbett. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. La cité suit sa plus vieille racine.",
    zh: "老根还记得河床的模样。整座城跟随它最古老的根前行。",
    jp: "古い根は今も川床を覚えている。都はその最古の根を追って歩く。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
