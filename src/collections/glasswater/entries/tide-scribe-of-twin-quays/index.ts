import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Tide Scribe of Twin Quays",
    es: "Escriba de mareas de Muelles Gemelos",
    de: "Gezeitenschreiber von Zwillingskai",
    fr: "Scribe des marées de Quai-Jumeau",
    zh: "双栈埠的记潮师",
    jp: "双子波止場の潮の書記",
  },
  flavor: {
    en: "Only one quay casts a shadow. The ink dries only at sea.",
    es: "Solo un muelle proyecta sombra. La tinta solo se seca en alta mar.",
    de: "Nur ein Kai wirft einen Schatten. Die Tinte trocknet nur auf See.",
    fr: "Un seul quai projette une ombre. L’encre ne sèche qu’en mer.",
    zh: "只有一座码头投下影子。墨迹只在海上才会干。",
    jp: "影があるのは片方の岸壁だけだ。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
