import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Pruning Hook of Redbark",
    es: "Podadera de Cortezaroja",
    de: "Hippe von Rotrinde",
    fr: "Serpe de Rouge-Écorce",
    zh: "赤皮村的修枝钩刀",
    jp: "赤樹の村の剪定鎌",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The edge bears a thin coat of honey.",
    es: "La enfermería huele a resina caliente. Una fina capa de miel cubre el filo.",
    de: "Die Krankenstube duftet nach warmem Harz. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "L’infirmerie sent la résine chaude. Un voile de miel recouvre le fil de la lame.",
    zh: "医舍里弥漫着热树脂的清香。刃上覆着薄薄一层蜂蜜。",
    jp: "療養所には温めた樹脂の香りが漂う。刃には蜂蜜が薄く塗ってある。",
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
    "modify-force",
    "weapon-attachment",
    "draw",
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
