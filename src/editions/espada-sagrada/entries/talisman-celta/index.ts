import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Celtic Talisman",
    es: "Talismán Celta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["The opponent chooses one of their Allies and destroys it."],
  abilityTextEs: "Tu oponente debe destruir un Aliado a su elección.",
  flavorText:
    "Vengo de los abismos donde se quiebran las espinas, voy hacia la luz junto a ti en lo profundo. Dame paz en el silencio para amarte más allá del tiempo, encontrarnos donde se cruzan las estrellas en la niebla del infinito.",
  behavior: [],
  deferredReason:
    "Requires the opponent interactively selecting one of their own Allies to destroy.",
  source: {
    recordId: 1468,
    torSlug: "talisman-celta",
    catalogueName: "talisman celta",
    unityArtworkId: 592,
  },
} satisfies IMyloCardEntry;
