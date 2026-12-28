import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Echo Warden of Twin Quays",
    es: "Guardiana de ecos de Muelles Gemelos",
    de: "Echowächterin von Zwillingskai",
    fr: "Gardienne des échos de Quai-Jumeau",
    zh: "双栈埠的守声人",
    jp: "双子波止場のこだまの番人",
  },
  flavor: {
    en: "Only one quay casts a shadow. No lost voice goes unanswered.",
    es: "Solo un muelle proyecta sombra. Toda voz perdida recibe respuesta.",
    de: "Nur ein Kai wirft einen Schatten. Jede verlorene Stimme erhält Antwort.",
    fr: "Un seul quai projette une ombre. Nulle voix perdue ne reste sans réponse.",
    zh: "只有一座码头投下影子。每一声迷途的呼唤都有回应。",
    jp: "影があるのは片方の岸壁だけだ。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
