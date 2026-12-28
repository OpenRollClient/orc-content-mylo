import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Glass Harpoon of Twin Quays",
    es: "Arpón de cristal de Muelles Gemelos",
    de: "Glasharpune von Zwillingskai",
    fr: "Harpon de verre de Quai-Jumeau",
    zh: "双栈埠的琉璃鱼叉",
    jp: "双子波止場の硝子の銛",
  },
  flavor: {
    en: "Only one quay casts a shadow. Its point catches the moon.",
    es: "Solo un muelle proyecta sombra. Su punta atrapa la luna.",
    de: "Nur ein Kai wirft einen Schatten. Die Spitze fängt den Mond ein.",
    fr: "Un seul quai projette une ombre. Sa pointe accroche la lune.",
    zh: "只有一座码头投下影子。叉尖挑起一轮月。",
    jp: "影があるのは片方の岸壁だけだ。刃先が月を捉える。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["weapon-attachment", "modify-force", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
