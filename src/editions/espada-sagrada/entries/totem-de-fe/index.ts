import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Totem of Faith",
    es: "Tótem de Fe",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "While this Totem is in play, each player can play at most one Talisman in the Talisman war.",
  ],
  abilityTextEs:
    "Mientras Tótem de Fe esté en juego, en guerra de Talismanes, cada jugador sólo puede jugar un Talismán.",
  flavorText:
    "La esperanza no desaparece, tan sólo se esconde en el corazón de los hombres.",
  behavior: [],
  deferredReason:
    "MaxOneCardPerTurn counts all cards played across Gold, Vigil, and Combat rather than capping specifically 1 Talisman per player during Guerra de Talismanes.",
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1338,
    torSlug: "totem-de-fe",
    catalogueName: "totem de fe",
    unityArtworkId: 462,
  },
} satisfies IMyloCardEntry;
