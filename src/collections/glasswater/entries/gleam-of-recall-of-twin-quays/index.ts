import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Gleam of Recall of Twin Quays",
    es: "Destello del recuerdo de Muelles Gemelos",
    de: "Erinnerungsschimmer von Zwillingskai",
    fr: "Lueur du souvenir de Quai-Jumeau",
    zh: "双栈埠的忆光术",
    jp: "双子波止場の追憶のきらめき",
  },
  flavor: {
    en: "Only one quay casts a shadow. An old kitchen fills with sunlight.",
    es: "Solo un muelle proyecta sombra. Una cocina de antaño se llena de sol.",
    de: "Nur ein Kai wirft einen Schatten. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Un seul quai projette une ombre. Le soleil envahit une cuisine d’autrefois.",
    zh: "只有一座码头投下影子。阳光洒满了记忆里的厨房。",
    jp: "影があるのは片方の岸壁だけだ。懐かしい台所に日が差す。",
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
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
