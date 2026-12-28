import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Deep Diver of Twin Quays",
    es: "Buzo del abismo de Muelles Gemelos",
    de: "Tiefentaucher von Zwillingskai",
    fr: "Plongeur des abysses de Quai-Jumeau",
    zh: "双栈埠的深潜者",
    jp: "双子波止場の深淵の潜り手",
  },
  flavor: {
    en: "Only one quay casts a shadow. A single tug means home.",
    es: "Solo un muelle proyecta sombra. Un tirón significa volver a casa.",
    de: "Nur ein Kai wirft einen Schatten. Ein Ruck heißt Heimkehr.",
    fr: "Un seul quai projette une ombre. Une secousse signifie le retour.",
    zh: "只有一座码头投下影子。拉一下绳子，就是回家。",
    jp: "影があるのは片方の岸壁だけだ。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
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
  abilityFamilies: ["attack-or-block", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
