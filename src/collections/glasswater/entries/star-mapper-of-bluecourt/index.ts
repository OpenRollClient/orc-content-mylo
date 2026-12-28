import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Star Mapper of Bluecourt",
    es: "Cartógrafa estelar de Patioazul",
    de: "Sternenkartografin von Blauhof",
    fr: "Cartographe céleste de Cour-d’Azur",
    zh: "蓝庭的星图师",
    jp: "青の中庭の星図描き",
  },
  flavor: {
    en: "Fish weave between the rafters. The stars below are older.",
    es: "Los peces zigzaguean entre las vigas. Las estrellas de abajo son más antiguas.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Die Sterne in der Tiefe sind älter.",
    fr: "Les poissons filent entre les chevrons. Les étoiles d’en bas sont plus anciennes.",
    zh: "鱼群穿梭于房梁之间。水下的星辰更为古老。",
    jp: "梁の間を魚が泳ぐ。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
