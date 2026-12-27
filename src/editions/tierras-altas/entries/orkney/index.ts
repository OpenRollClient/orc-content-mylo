import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "272",
  name: {
    en: "Orkney",
    es: "Orkney",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, mientras Orkney esté en juego, nombra una Raza. No se pueden jugar Aliados de esa Raza.",
  flavorText:
    "La isla fortificada de Owen, miles de guerreros nobles nacerían ahí.",
  behavior: [],
  deferredReason:
    "Naming a lineage during Vigil to prohibit playing Allies of that lineage while Orkney remains in play (RestrictAction does not read context.chosenLineage or clear on WhileSourceInPlay).",
  source: {
    recordId: 9129,
    torSlug: "orkney",
    catalogueName: "orkney",
  },
} satisfies IMyloCardEntry;
