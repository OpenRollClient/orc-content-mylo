import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Pruning Hook of Graftford",
    es: "Podadera de Vadoinjerto",
    de: "Hippe von Pfropffurt",
    fr: "Serpe de Guégreffe",
    zh: "接枝渡的修枝钩刀",
    jp: "接ぎ木の渡しの剪定鎌",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The edge bears a thin coat of honey.",
    es: "Las raíces viejas aún recuerdan el cauce. Una fina capa de miel cubre el filo.",
    de: "Alte Wurzeln kennen noch das Flussbett. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Un voile de miel recouvre le fil de la lame.",
    zh: "老根还记得河床的模样。刃上覆着薄薄一层蜂蜜。",
    jp: "古い根は今も川床を覚えている。刃には蜂蜜が薄く塗ってある。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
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
    },
  ],
  abilityFamilies: ["weapon-attachment", "modify-force", "mill", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
