import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Titania",
    es: "Titania",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [
    "While Titania is in play, your other Faeries gain 1 Force and can attack on entry.",
  ],
  abilityTextEs:
    "Mientras Titania esté en juego, tus demás Faeries ganan + 1 a la fuerza y pueden atacar cuando entran en juego.",
  flavorText:
    "En tierras invisibles para el ojo humano, una reina guiada sólo por sus deseos comanda los corazones de una raza que se retira a la donde siempre es crepúsculo de verano.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "faerie",
        flags: ["GrantsAttackOnEntry"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1305,
    torSlug: "titania",
    catalogueName: "titania",
    unityArtworkId: 429,
  },
} satisfies IMyloCardEntry;
