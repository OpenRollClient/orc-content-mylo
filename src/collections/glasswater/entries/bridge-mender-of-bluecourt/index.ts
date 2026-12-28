import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Bridge Mender of Bluecourt",
    es: "Reparador de puentes de Patioazul",
    de: "Brückenbauer von Blauhof",
    fr: "Raccommodeur de ponts de Cour-d’Azur",
    zh: "蓝庭的修桥匠",
    jp: "青の中庭の橋直し",
  },
  flavor: {
    en: "Fish weave between the rafters. Even a single plank can reunite families.",
    es: "Los peces zigzaguean entre las vigas. Basta un tablón para reunir a una familia.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Ein Brett kann Familien wieder vereinen.",
    fr: "Les poissons filent entre les chevrons. Une planche suffit parfois à réunir une famille.",
    zh: "鱼群穿梭于房梁之间。一块木板也能让家人团聚。",
    jp: "梁の間を魚が泳ぐ。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "defender",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
