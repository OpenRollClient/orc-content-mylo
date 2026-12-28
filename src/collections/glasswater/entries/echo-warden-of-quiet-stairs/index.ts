import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Echo Warden of Quiet Stairs",
    es: "Guardiana de ecos de Gradas Mudas",
    de: "Echowächterin von Stillstiege",
    fr: "Gardienne des échos de Marche-Muette",
    zh: "静阶的守声人",
    jp: "静寂の階のこだまの番人",
  },
  flavor: {
    en: "The last step leads into the sky. No lost voice goes unanswered.",
    es: "El último peldaño da al cielo. Toda voz perdida recibe respuesta.",
    de: "Die letzte Stufe führt in den Himmel. Jede verlorene Stimme erhält Antwort.",
    fr: "La dernière marche débouche sur le ciel. Nulle voix perdue ne reste sans réponse.",
    zh: "最后一级台阶通往天空。每一声迷途的呼唤都有回应。",
    jp: "最後の一段は空へ続く。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
