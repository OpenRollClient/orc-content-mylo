import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Glass Harpoon of Bluecourt",
    es: "Arpón de cristal de Patioazul",
    de: "Glasharpune von Blauhof",
    fr: "Harpon de verre de Cour-d’Azur",
    zh: "蓝庭的琉璃鱼叉",
    jp: "青の中庭の硝子の銛",
  },
  flavor: {
    en: "Fish weave between the rafters. Its point catches the moon.",
    es: "Los peces zigzaguean entre las vigas. Su punta atrapa la luna.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Die Spitze fängt den Mond ein.",
    fr: "Les poissons filent entre les chevrons. Sa pointe accroche la lune.",
    zh: "鱼群穿梭于房梁之间。叉尖挑起一轮月。",
    jp: "梁の間を魚が泳ぐ。刃先が月を捉える。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["weapon-attachment", "modify-force", "mill", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
