import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Echo Warden of Last Mooring",
    es: "Guardiana de ecos de Puerto Postrero",
    de: "Echowächterin von Endhafen",
    fr: "Gardienne des échos de Dernière Amarre",
    zh: "终泊港的守声人",
    jp: "果ての船着場のこだまの番人",
  },
  flavor: {
    en: "Every rope bears a family knot. No lost voice goes unanswered.",
    es: "Cada cabo lleva el nudo de una familia. Toda voz perdida recibe respuesta.",
    de: "Jedes Tau trägt den Knoten einer Familie. Jede verlorene Stimme erhält Antwort.",
    fr: "Chaque corde porte le nœud d’une famille. Nulle voix perdue ne reste sans réponse.",
    zh: "每根缆绳都系着一家的绳结。每一声迷途的呼唤都有回应。",
    jp: "係留索の結び方は家ごとに違う。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
