import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Rescue Otter of Bluecourt",
    es: "Nutria de rescate de Patioazul",
    de: "Rettungsotter von Blauhof",
    fr: "Loutre de sauvetage de Cour-d’Azur",
    zh: "蓝庭的救援水獭",
    jp: "青の中庭の救助カワウソ",
  },
  flavor: {
    en: "Fish weave between the rafters. Small teeth hold the lifeline fast.",
    es: "Los peces zigzaguean entre las vigas. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Les poissons filent entre les chevrons. De petites dents agrippent la corde de secours.",
    zh: "鱼群穿梭于房梁之间。小小的牙齿紧咬救生绳。",
    jp: "梁の間を魚が泳ぐ。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
