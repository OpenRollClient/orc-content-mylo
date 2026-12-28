import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Echo Warden of Bluecourt",
    es: "Guardiana de ecos de Patioazul",
    de: "Echowächterin von Blauhof",
    fr: "Gardienne des échos de Cour-d’Azur",
    zh: "蓝庭的守声人",
    jp: "青の中庭のこだまの番人",
  },
  flavor: {
    en: "Fish weave between the rafters. No lost voice goes unanswered.",
    es: "Los peces zigzaguean entre las vigas. Toda voz perdida recibe respuesta.",
    de: "Fische huschen zwischen den Dachsparren hindurch. Jede verlorene Stimme erhält Antwort.",
    fr: "Les poissons filent entre les chevrons. Nulle voix perdue ne reste sans réponse.",
    zh: "鱼群穿梭于房梁之间。每一声迷途的呼唤都有回应。",
    jp: "梁の間を魚が泳ぐ。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Fury"],
  force: 2,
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
          amount: 3,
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
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
