import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Pruning Hook of Rosethorn",
    es: "Podadera de Rosalzarza",
    de: "Hippe von Rosendorn",
    fr: "Serpe de Roncefleur",
    zh: "蔷棘堡的修枝钩刀",
    jp: "茨の砦の剪定鎌",
  },
  flavor: {
    en: "The watchtower blooms in winter. The edge bears a thin coat of honey.",
    es: "La atalaya florece en invierno. Una fina capa de miel cubre el filo.",
    de: "Der Wachturm blüht im Winter. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "La tour de guet fleurit en hiver. Un voile de miel recouvre le fil de la lame.",
    zh: "望楼在严冬开花。刃上覆着薄薄一层蜂蜜。",
    jp: "冬になると物見塔に花が咲く。刃には蜂蜜が薄く塗ってある。",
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
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
