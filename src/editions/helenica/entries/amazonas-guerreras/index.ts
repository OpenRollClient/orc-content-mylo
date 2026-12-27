import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Amazonas Guerreras",
    es: "Amazonas Guerreras",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si hay otra Amazonas Guerreras en juego, su coste es 0.",
  flavorText:
    "Poderosas guerreras, protectoras de la feminidad. Tan sólo ellas conocen los secretos de Hera.",
  behavior: [],
  deferredReason:
    "IMyloDuelCostModifierConfig has no cardNameKey filter to reduce the cost specifically of another Amazonas Guerreras in hand.",
  source: {
    recordId: 1606,
    torSlug: "amazonas-guerreras",
    catalogueName: "amazonas guerreras",
  },
} satisfies IMyloCardEntry;
