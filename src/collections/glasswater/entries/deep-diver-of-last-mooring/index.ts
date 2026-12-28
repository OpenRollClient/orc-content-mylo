import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Deep Diver of Last Mooring",
    es: "Buzo del abismo de Puerto Postrero",
    de: "Tiefentaucher von Endhafen",
    fr: "Plongeur des abysses de Dernière Amarre",
    zh: "终泊港的深潜者",
    jp: "果ての船着場の深淵の潜り手",
  },
  flavor: {
    en: "Every rope bears a family knot. A single tug means home.",
    es: "Cada cabo lleva el nudo de una familia. Un tirón significa volver a casa.",
    de: "Jedes Tau trägt den Knoten einer Familie. Ein Ruck heißt Heimkehr.",
    fr: "Chaque corde porte le nœud d’une famille. Une secousse signifie le retour.",
    zh: "每根缆绳都系着一家的绳结。拉一下绳子，就是回家。",
    jp: "係留索の結び方は家ごとに違う。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
