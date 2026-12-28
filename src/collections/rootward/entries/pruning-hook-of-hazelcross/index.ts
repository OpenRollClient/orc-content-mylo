import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Pruning Hook of Hazelcross",
    es: "Podadera de Cruceavellano",
    de: "Hippe von Haselkreuz",
    fr: "Serpe de Croix-Noisette",
    zh: "榛木关的修枝钩刀",
    jp: "榛の辻の剪定鎌",
  },
  flavor: {
    en: "Two roads cross on a living branch. The edge bears a thin coat of honey.",
    es: "Dos caminos se cruzan en una rama viva. Una fina capa de miel cubre el filo.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "Deux chemins se croisent sur une branche vivante. Un voile de miel recouvre le fil de la lame.",
    zh: "两条路在活树枝上交会。刃上覆着薄薄一层蜂蜜。",
    jp: "生きた枝の上で二つの道が交わる。刃には蜂蜜が薄く塗ってある。",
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
  cost: 4,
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
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "mill",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
