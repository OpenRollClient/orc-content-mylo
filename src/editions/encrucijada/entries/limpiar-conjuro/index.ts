import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "308",
  name: {
    en: "Limpiar Conjuro",
    es: "Limpiar Conjuro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela la habilidad de un Tótem o Arma que esté afectando a una de tus cartas en juego, por el resto del juego.",
  flavorText:
    "Fuera maleficios, maldiciones y dolores. Adiós a la enfermedad y la peste ¡Que los demonios vuelen lejos de mí!.",
  behavior: [],
  deferredReason:
    "Requires filtering target Totems/Weapons to those currently affecting an own card in play and permanently cancelling their effect.",
  source: {
    recordId: 9295,
    torSlug: "limpiar_conjuro",
    catalogueName: "limpiar conjuro",
  },
} satisfies IMyloCardEntry;
