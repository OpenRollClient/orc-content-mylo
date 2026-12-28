import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Deep Diver of Bluecourt",
    es: "Buzo del abismo de Patioazul",
    de: "Tiefentaucher von Blauhof",
    fr: "Plongeur des abysses de Cour-d’Azur",
    zh: "蓝庭的深潜者",
    jp: "青の中庭の深淵の潜り手",
  },
  flavor: {
    en: "Fish weave between the rafters. A single tug means home.",
    es: "Los peces zigzaguean entre las vigas. Un tirón significa volver a casa.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Ein Ruck heißt Heimkehr.",
    fr: "Les poissons filent entre les chevrons. Une secousse signifie le retour.",
    zh: "鱼群穿梭于房梁之间。拉一下绳子，就是回家。",
    jp: "梁の間を魚が泳ぐ。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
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
