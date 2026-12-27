import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Finn Mac Cool",
    es: "Finn Mac Cool",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Finn Mac Cool entra en juego destruye todas las copias en juego de un Aliado, Tótem o Arma oponente que modifique la fuerza.",
  flavorText: "El mejor guerrero de una nación, lider de los Fianna.",
  behavior: [],
  deferredReason:
    "Needs force-modifier card predicate and destroy-all-copies-in-play operation for the selected card.",
  source: {
    recordId: 8890,
    torSlug: "finn_mac_cool",
    catalogueName: "finn mac cool",
  },
} satisfies IMyloCardEntry;
