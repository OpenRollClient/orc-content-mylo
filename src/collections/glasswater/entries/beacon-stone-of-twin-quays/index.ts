import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Beacon Stone of Twin Quays",
    es: "Piedra guía de Muelles Gemelos",
    de: "Leuchtstein von Zwillingskai",
    fr: "Pierre-balise de Quai-Jumeau",
    zh: "双栈埠的引航石",
    jp: "双子波止場の導きの石",
  },
  flavor: {
    en: "Only one quay casts a shadow. Its glow pulses like a heartbeat.",
    es: "Solo un muelle proyecta sombra. Su luz late como un corazón.",
    de: "Nur ein Kai wirft einen Schatten. Sein Licht pulsiert wie ein Herz.",
    fr: "Un seul quai projette une ombre. Sa lumière bat comme un cœur.",
    zh: "只有一座码头投下影子。微光如心跳般明灭。",
    jp: "影があるのは片方の岸壁だけだ。その光は鼓動のように脈打つ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
