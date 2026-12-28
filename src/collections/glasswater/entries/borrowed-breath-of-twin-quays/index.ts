import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Borrowed Breath of Twin Quays",
    es: "Aliento prestado de Muelles Gemelos",
    de: "Geborgter Atem von Zwillingskai",
    fr: "Souffle emprunté de Quai-Jumeau",
    zh: "双栈埠的借息术",
    jp: "双子波止場の借りた息",
  },
  flavor: {
    en: "Only one quay casts a shadow. Two hearts share one breath.",
    es: "Solo un muelle proyecta sombra. Dos corazones comparten un aliento.",
    de: "Nur ein Kai wirft einen Schatten. Zwei Herzen teilen einen Atemzug.",
    fr: "Un seul quai projette une ombre. Deux cœurs partagent un souffle.",
    zh: "只有一座码头投下影子。两颗心共用一口气。",
    jp: "影があるのは片方の岸壁だけだ。二つの心臓が一息を分け合う。",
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
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
