import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Echo Warden of Tideglass",
    es: "Guardiana de ecos de Mareavidrio",
    de: "Echowächterin von Flutglas",
    fr: "Gardienne des échos de Verremarée",
    zh: "潮镜台的守声人",
    jp: "潮鏡台のこだまの番人",
  },
  flavor: {
    en: "Each tide uncovers another mirror. No lost voice goes unanswered.",
    es: "Cada marea descubre otro espejo. Toda voz perdida recibe respuesta.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Jede verlorene Stimme erhält Antwort.",
    fr: "Chaque marée découvre un autre miroir. Nulle voix perdue ne reste sans réponse.",
    zh: "每次潮来，又有一面镜子显露。每一声迷途的呼唤都有回应。",
    jp: "潮が動くたび、また一枚の鏡が現れる。迷子の声には必ず返事が届く。",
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
  cost: 3,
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
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
