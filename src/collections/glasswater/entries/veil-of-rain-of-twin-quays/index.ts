import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Veil of Rain of Twin Quays",
    es: "Velo de lluvia de Muelles Gemelos",
    de: "Regenschleier von Zwillingskai",
    fr: "Voile de pluie de Quai-Jumeau",
    zh: "双栈埠的雨幕术",
    jp: "双子波止場の雨の帳",
  },
  flavor: {
    en: "Only one quay casts a shadow. Raindrops blur the border between worlds.",
    es: "Solo un muelle proyecta sombra. La lluvia desdibuja la frontera entre mundos.",
    de: "Nur ein Kai wirft einen Schatten. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Un seul quai projette une ombre. La pluie brouille la frontière entre les mondes.",
    zh: "只有一座码头投下影子。雨滴模糊了两界的边界。",
    jp: "影があるのは片方の岸壁だけだ。雨粒が世界の境をぼかす。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
