import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Echo Warden of Silverwake",
    es: "Guardiana de ecos de Surcoplata",
    de: "Echowächterin von Silberwasser",
    fr: "Gardienne des échos de Sillage-d’Argent",
    zh: "银波湾的守声人",
    jp: "銀波の入江のこだまの番人",
  },
  flavor: {
    en: "Oars write silver across the dark. No lost voice goes unanswered.",
    es: "Los remos trazan plata en la oscuridad. Toda voz perdida recibe respuesta.",
    de: "Ruder zeichnen Silber ins Dunkel. Jede verlorene Stimme erhält Antwort.",
    fr: "Les rames tracent des traits d’argent dans le noir. Nulle voix perdue ne reste sans réponse.",
    zh: "船桨在夜色里划出银痕。每一声迷途的呼唤都有回应。",
    jp: "櫂が闇に銀の筋を引く。迷子の声には必ず返事が届く。",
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
  cost: 3,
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
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
