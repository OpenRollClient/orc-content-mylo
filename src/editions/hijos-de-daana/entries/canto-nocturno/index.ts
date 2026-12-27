import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "188",
  name: {
    en: "Canto Nocturno",
    es: "Canto Nocturno",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si todos los Aliados en juego son de raza Sombra, uno de tus Aliados de raza Sombra gana 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Si la luz muere de noche, los seres de la oscuridad han de tomar al mundo bajo sus brazos.",
  behavior: [],
  deferredReason:
    "Needs universal play condition verifying all Allies in play on both sides are Shadow.",
  source: {
    recordId: 9045,
    torSlug: "canto_nocturno",
    catalogueName: "canto nocturno",
  },
} satisfies IMyloCardEntry;
