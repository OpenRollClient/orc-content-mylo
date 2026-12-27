import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Semhain",
    es: "Semhain",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tus Oros generan el doble hasta la Fase Final. Carta única.",
  flavorText:
    "Celebrar es lo más importante, el fin del verano, el comienzo de una aventura.",
  behavior: [],
  deferredReason:
    "Needs turn-scoped Gold production multiplier doubling Gold output (card is also Unique).",
  source: {
    recordId: 8982,
    torSlug: "semhain",
    catalogueName: "semhain",
  },
} satisfies IMyloCardEntry;
