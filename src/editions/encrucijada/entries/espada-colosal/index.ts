import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "321",
  name: {
    en: "Espada Colosal",
    es: "Espada Colosal",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador no puede ser agrupado a menos que tenga fuerza superior a 5. El Aliado que bloquee al portador tiene fuerza 1.",
  flavorText:
    "Es una hoja doble, hecha para cortar a jinete y montura, pocos fueron sus usuarias, aun menos quienes se salvaron de su filo.",
  behavior: [],
  deferredReason:
    "Requires a Force-threshold (>5) regroup gate on the bearer and setting the Force of any Ally blocking the bearer to 1.",
  source: {
    recordId: 9308,
    torSlug: "espada_colosal",
    catalogueName: "espada colosal",
  },
} satisfies IMyloCardEntry;
