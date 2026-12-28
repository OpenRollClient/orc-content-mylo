import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Echo Warden of Reedspire",
    es: "Guardiana de ecos de Torrejunco",
    de: "Echowächterin von Schilfturm",
    fr: "Gardienne des échos de Tour-Roseau",
    zh: "芦苇塔的守声人",
    jp: "葦の塔のこだまの番人",
  },
  flavor: {
    en: "Herons nest above the flood line. No lost voice goes unanswered.",
    es: "Las garzas anidan sobre la marca de la crecida. Toda voz perdida recibe respuesta.",
    de: "Reiher nisten über der Hochwassermarke. Jede verlorene Stimme erhält Antwort.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Nulle voix perdue ne reste sans réponse.",
    zh: "苍鹭在洪痕上方筑巢。每一声迷途的呼唤都有回应。",
    jp: "水の跡より高く、サギが巣を編む。迷子の声には必ず返事が届く。",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
