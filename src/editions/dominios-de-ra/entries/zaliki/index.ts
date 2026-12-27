import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Zaliki",
    es: "Zaliki",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Zaliki bloquea y es destruido, puedes buscar un Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Nacida bajo una sagrada estrella, la hermosa señora de Tebas no tiene miedo de hombre alguno. Isis está en el cielo, procura esperanzas para todos.",
  behavior: [],
  deferredReason:
    "Remember that the destroyed card blocked during the current combat.",
  source: {
    recordId: 1852,
    torSlug: "zaliki",
    catalogueName: "zaliki",
  },
} satisfies IMyloCardEntry;
