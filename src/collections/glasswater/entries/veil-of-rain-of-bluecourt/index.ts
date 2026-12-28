import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Veil of Rain of Bluecourt",
    es: "Velo de lluvia de Patioazul",
    de: "Regenschleier von Blauhof",
    fr: "Voile de pluie de Cour-d’Azur",
    zh: "蓝庭的雨幕术",
    jp: "青の中庭の雨の帳",
  },
  flavor: {
    en: "Fish weave between the rafters. Raindrops blur the border between worlds.",
    es: "Los peces zigzaguean entre las vigas. La lluvia desdibuja la frontera entre mundos.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Les poissons filent entre les chevrons. La pluie brouille la frontière entre les mondes.",
    zh: "鱼群穿梭于房梁之间。雨滴模糊了两界的边界。",
    jp: "梁の間を魚が泳ぐ。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
