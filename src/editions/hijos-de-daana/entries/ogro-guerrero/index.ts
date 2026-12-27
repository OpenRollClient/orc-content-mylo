import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "161",
  name: {
    en: "Ogro Guerrero",
    es: "Ogro Guerrero",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 6,
  force: 6,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Ogro Guerrero entre en juego sólo debes tener en juego Aliados de fuerza superior a 5.",
  flavorText:
    "Incluso después de los fomores, la tierra quedó plagada de monstruosas criaturas.",
  behavior: [],
  deferredReason:
    "Needs universal play condition verifying every own Ally currently in play has Force > 5.",
  source: {
    recordId: 9018,
    torSlug: "ogro_guerrero",
    catalogueName: "ogro guerrero",
  },
} satisfies IMyloCardEntry;
