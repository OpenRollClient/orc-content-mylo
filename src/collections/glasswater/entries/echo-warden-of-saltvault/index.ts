import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Echo Warden of Saltvault",
    es: "Guardiana de ecos de Bóvedasal",
    de: "Echowächterin von Salzgewölbe",
    fr: "Gardienne des échos de Voûte-Saline",
    zh: "盐窖的守声人",
    jp: "塩の蔵のこだまの番人",
  },
  flavor: {
    en: "Names bloom in salt on the walls. No lost voice goes unanswered.",
    es: "Brotan nombres de sal en los muros. Toda voz perdida recibe respuesta.",
    de: "An den Wänden blühen Namen aus Salz. Jede verlorene Stimme erhält Antwort.",
    fr: "Des noms de sel fleurissent sur les murs. Nulle voix perdue ne reste sans réponse.",
    zh: "盐花在墙上结成一个个名字。每一声迷途的呼唤都有回应。",
    jp: "壁に塩が浮き、人の名を描く。迷子の声には必ず返事が届く。",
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
  cost: 4,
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
