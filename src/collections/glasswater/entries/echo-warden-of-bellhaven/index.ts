import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Echo Warden of Bellhaven",
    es: "Guardiana de ecos de Puertocampana",
    de: "Echowächterin von Glockenhafen",
    fr: "Gardienne des échos de Port-Carillon",
    zh: "鸣钟港的守声人",
    jp: "鐘鳴り港のこだまの番人",
  },
  flavor: {
    en: "Sunken bells toll at dawn. No lost voice goes unanswered.",
    es: "Las campanas sumergidas tañen al alba. Toda voz perdida recibe respuesta.",
    de: "Versunkene Glocken läuten im Morgengrauen. Jede verlorene Stimme erhält Antwort.",
    fr: "Les cloches englouties sonnent à l’aube. Nulle voix perdue ne reste sans réponse.",
    zh: "沉钟在黎明敲响。每一声迷途的呼唤都有回应。",
    jp: "沈んだ鐘が夜明けを告げる。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
