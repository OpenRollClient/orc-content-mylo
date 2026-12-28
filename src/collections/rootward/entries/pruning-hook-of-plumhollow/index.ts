import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Pruning Hook of Plumhollow",
    es: "Podadera de Ciruelabaja",
    de: "Hippe von Pflaumengrund",
    fr: "Serpe de Valprune",
    zh: "梅谷的修枝钩刀",
    jp: "梅の谷の剪定鎌",
  },
  flavor: {
    en: "A single plum tree shades the market. The edge bears a thin coat of honey.",
    es: "Un solo ciruelo da sombra al mercado. Una fina capa de miel cubre el filo.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "Un seul prunier ombrage le marché. Un voile de miel recouvre le fil de la lame.",
    zh: "一株梅树为整座集市遮阴。刃上覆着薄薄一层蜂蜜。",
    jp: "一本の梅の木が市場をすっぽり覆う。刃には蜂蜜が薄く塗ってある。",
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
  cost: 2,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment"],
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
