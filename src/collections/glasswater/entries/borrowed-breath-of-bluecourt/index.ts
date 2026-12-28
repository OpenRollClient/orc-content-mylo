import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Borrowed Breath of Bluecourt",
    es: "Aliento prestado de Patioazul",
    de: "Geborgter Atem von Blauhof",
    fr: "Souffle emprunté de Cour-d’Azur",
    zh: "蓝庭的借息术",
    jp: "青の中庭の借りた息",
  },
  flavor: {
    en: "Fish weave between the rafters. Two hearts share one breath.",
    es: "Los peces zigzaguean entre las vigas. Dos corazones comparten un aliento.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Zwei Herzen teilen einen Atemzug.",
    fr: "Les poissons filent entre les chevrons. Deux cœurs partagent un souffle.",
    zh: "鱼群穿梭于房梁之间。两颗心共用一口气。",
    jp: "梁の間を魚が泳ぐ。二つの心臓が一息を分け合う。",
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
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
