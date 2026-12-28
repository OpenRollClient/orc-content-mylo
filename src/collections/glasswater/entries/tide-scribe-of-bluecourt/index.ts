import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Tide Scribe of Bluecourt",
    es: "Escriba de mareas de Patioazul",
    de: "Gezeitenschreiber von Blauhof",
    fr: "Scribe des marées de Cour-d’Azur",
    zh: "蓝庭的记潮师",
    jp: "青の中庭の潮の書記",
  },
  flavor: {
    en: "Fish weave between the rafters. The ink dries only at sea.",
    es: "Los peces zigzaguean entre las vigas. La tinta solo se seca en alta mar.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Die Tinte trocknet nur auf See.",
    fr: "Les poissons filent entre les chevrons. L’encre ne sèche qu’en mer.",
    zh: "鱼群穿梭于房梁之间。墨迹只在海上才会干。",
    jp: "梁の間を魚が泳ぐ。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
