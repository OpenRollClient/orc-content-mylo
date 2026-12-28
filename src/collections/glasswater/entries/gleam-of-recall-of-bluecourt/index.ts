import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Gleam of Recall of Bluecourt",
    es: "Destello del recuerdo de Patioazul",
    de: "Erinnerungsschimmer von Blauhof",
    fr: "Lueur du souvenir de Cour-d’Azur",
    zh: "蓝庭的忆光术",
    jp: "青の中庭の追憶のきらめき",
  },
  flavor: {
    en: "Fish weave between the rafters. An old kitchen fills with sunlight.",
    es: "Los peces zigzaguean entre las vigas. Una cocina de antaño se llena de sol.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Les poissons filent entre les chevrons. Le soleil envahit une cuisine d’autrefois.",
    zh: "鱼群穿梭于房梁之间。阳光洒满了记忆里的厨房。",
    jp: "梁の間を魚が泳ぐ。懐かしい台所に日が差す。",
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
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
