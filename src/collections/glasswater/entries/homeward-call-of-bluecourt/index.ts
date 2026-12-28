import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Homeward Call of Bluecourt",
    es: "Llamado del hogar de Patioazul",
    de: "Heimatruf von Blauhof",
    fr: "Appel du foyer de Cour-d’Azur",
    zh: "蓝庭的归家咒",
    jp: "青の中庭の帰郷の呼び声",
  },
  flavor: {
    en: "Fish weave between the rafters. A familiar whistle crosses the water.",
    es: "Los peces zigzaguean entre las vigas. Un silbido familiar cruza el agua.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Les poissons filent entre les chevrons. Un sifflement familier traverse les eaux.",
    zh: "鱼群穿梭于房梁之间。熟悉的口哨声掠过水面。",
    jp: "梁の間を魚が泳ぐ。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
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
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
