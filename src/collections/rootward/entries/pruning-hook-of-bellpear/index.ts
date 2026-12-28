import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Pruning Hook of Bellpear",
    es: "Podadera de Peraclara",
    de: "Hippe von Glockenbirn",
    fr: "Serpe de Bellepoire",
    zh: "铃梨镇的修枝钩刀",
    jp: "鐘梨の里の剪定鎌",
  },
  flavor: {
    en: "The pears chime at every step. The edge bears a thin coat of honey.",
    es: "Las peras repican a cada paso. Una fina capa de miel cubre el filo.",
    de: "Bei jedem Schritt läuten die Birnen. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "À chaque pas, les poires tintent. Un voile de miel recouvre le fil de la lame.",
    zh: "城每走一步，梨子便叮当作响。刃上覆着薄薄一层蜂蜜。",
    jp: "都が歩くたびに梨が鳴る。刃には蜂蜜が薄く塗ってある。",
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
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "mill",
    "draw",
    "damage-or-reflection",
  ],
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
