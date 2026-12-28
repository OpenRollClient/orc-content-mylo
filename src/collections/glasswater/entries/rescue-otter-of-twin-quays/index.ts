import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Rescue Otter of Twin Quays",
    es: "Nutria de rescate de Muelles Gemelos",
    de: "Rettungsotter von Zwillingskai",
    fr: "Loutre de sauvetage de Quai-Jumeau",
    zh: "双栈埠的救援水獭",
    jp: "双子波止場の救助カワウソ",
  },
  flavor: {
    en: "Only one quay casts a shadow. Small teeth hold the lifeline fast.",
    es: "Solo un muelle proyecta sombra. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Nur ein Kai wirft einen Schatten. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Un seul quai projette une ombre. De petites dents agrippent la corde de secours.",
    zh: "只有一座码头投下影子。小小的牙齿紧咬救生绳。",
    jp: "影があるのは片方の岸壁だけだ。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
