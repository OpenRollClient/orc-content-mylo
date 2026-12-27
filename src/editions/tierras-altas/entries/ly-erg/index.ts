import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "330",
  name: {
    en: "Ly Erg",
    es: "Ly Erg",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que destruya a Ly Erg debe ser destruido en la Fase Final",
  flavorText:
    "Un soldado ha muerto y un espectro se ha levantado, si dejas que te provoque morirás a media noche.",
  behavior: [],
  deferredReason:
    "Schedules the specific opposing Ally that destroyed Ly Erg to be destroyed at End of Turn (Trigger.Destroyed does not pass the destroying card and no schedule-destroy-other op exists).",
  source: {
    recordId: 9187,
    torSlug: "ly_erg",
    catalogueName: "ly erg",
  },
} satisfies IMyloCardEntry;
