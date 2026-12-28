import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Pruning Hook of Waxbridge",
    es: "Podadera de Puentecera",
    de: "Hippe von Wachsbrück",
    fr: "Serpe de Pont-de-Cire",
    zh: "蜡桥的修枝钩刀",
    jp: "蜜蝋橋の剪定鎌",
  },
  flavor: {
    en: "The bees mend the bridge each night. The edge bears a thin coat of honey.",
    es: "Las abejas reparan el puente cada noche. Una fina capa de miel cubre el filo.",
    de: "Nachts flicken die Bienen die Brücke. Eine dünne Honigschicht glänzt auf der Schneide.",
    fr: "Chaque nuit, les abeilles réparent le pont. Un voile de miel recouvre le fil de la lame.",
    zh: "每晚，蜜蜂都会修补桥面。刃上覆着薄薄一层蜂蜜。",
    jp: "夜ごと蜜蜂が橋を繕う。刃には蜂蜜が薄く塗ってある。",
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
      trigger: "block",
      goldCost: 0,
      operations: [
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
