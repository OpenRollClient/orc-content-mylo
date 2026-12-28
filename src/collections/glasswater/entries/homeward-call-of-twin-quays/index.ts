import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Homeward Call of Twin Quays",
    es: "Llamado del hogar de Muelles Gemelos",
    de: "Heimatruf von Zwillingskai",
    fr: "Appel du foyer de Quai-Jumeau",
    zh: "双栈埠的归家咒",
    jp: "双子波止場の帰郷の呼び声",
  },
  flavor: {
    en: "Only one quay casts a shadow. A familiar whistle crosses the water.",
    es: "Solo un muelle proyecta sombra. Un silbido familiar cruza el agua.",
    de: "Nur ein Kai wirft einen Schatten. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Un seul quai projette une ombre. Un sifflement familier traverse les eaux.",
    zh: "只有一座码头投下影子。熟悉的口哨声掠过水面。",
    jp: "影があるのは片方の岸壁だけだ。懐かしい口笛が水面を渡る。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
