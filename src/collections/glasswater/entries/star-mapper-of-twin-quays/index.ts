import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Star Mapper of Twin Quays",
    es: "Cartógrafa estelar de Muelles Gemelos",
    de: "Sternenkartografin von Zwillingskai",
    fr: "Cartographe céleste de Quai-Jumeau",
    zh: "双栈埠的星图师",
    jp: "双子波止場の星図描き",
  },
  flavor: {
    en: "Only one quay casts a shadow. The stars below are older.",
    es: "Solo un muelle proyecta sombra. Las estrellas de abajo son más antiguas.",
    de: "Nur ein Kai wirft einen Schatten. Die Sterne in der Tiefe sind älter.",
    fr: "Un seul quai projette une ombre. Les étoiles d’en bas sont plus anciennes.",
    zh: "只有一座码头投下影子。水下的星辰更为古老。",
    jp: "影があるのは片方の岸壁だけだ。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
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
