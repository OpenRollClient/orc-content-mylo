import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Bridge Mender of Twin Quays",
    es: "Reparador de puentes de Muelles Gemelos",
    de: "Brückenbauer von Zwillingskai",
    fr: "Raccommodeur de ponts de Quai-Jumeau",
    zh: "双栈埠的修桥匠",
    jp: "双子波止場の橋直し",
  },
  flavor: {
    en: "Only one quay casts a shadow. Even a single plank can reunite families.",
    es: "Solo un muelle proyecta sombra. Basta un tablón para reunir a una familia.",
    de: "Nur ein Kai wirft einen Schatten. Ein Brett kann Familien wieder vereinen.",
    fr: "Un seul quai projette une ombre. Une planche suffit parfois à réunir une famille.",
    zh: "只有一座码头投下影子。一块木板也能让家人团聚。",
    jp: "影があるのは片方の岸壁だけだ。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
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
      trigger: "attack",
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
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
