import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Echo Warden of Siltgarden",
    es: "Guardiana de ecos de Jardín del Limo",
    de: "Echowächterin von Schlickgarten",
    fr: "Gardienne des échos de Jardin de Vase",
    zh: "淤泥园的守声人",
    jp: "泥の庭のこだまの番人",
  },
  flavor: {
    en: "White lilies mark the buried streets. No lost voice goes unanswered.",
    es: "Los lirios blancos señalan las calles sepultadas. Toda voz perdida recibe respuesta.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Jede verlorene Stimme erhält Antwort.",
    fr: "Des lys blancs dessinent les rues ensevelies. Nulle voix perdue ne reste sans réponse.",
    zh: "白百合勾出深埋的街巷。每一声迷途的呼唤都有回应。",
    jp: "白百合が埋もれた道を縁取る。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
