import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "320",
  name: {
    en: "Targe",
    es: "Targe",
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
    "El portador de Targe gana 4 a la fuerza. Por cada otro Aliado que controles, el portador de Targe pierde 1 a la fuerza.",
  flavorText:
    "El escudo te será fiel en batalla, no temas, sólo desconfía de tus aliados, hermano.",
  behavior: [],
  deferredReason:
    "Bearer gains +4 force minus 1 per other Ally controlled (no BearerPerOtherOwnAlly force condition in EMyloDuelForceCondition).",
  source: {
    recordId: 9177,
    torSlug: "targe",
    catalogueName: "targe",
  },
} satisfies IMyloCardEntry;
