import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Carreras de Carman",
    es: "Carreras de Carman",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado gana 3 a la fuerza y es Imbloqueable hasta la Fase Final. Si no es destruido debe ser desterrado.",
  flavorText:
    "Las doncellas corren representando a su pueblo, bellas amazonas, portadoras del secreto de la vida.",
  behavior: [],
  deferredReason:
    "Needs end-of-turn scheduled Banish marker placed on a targeted Ally.",
  source: {
    recordId: 8984,
    torSlug: "carreras_de_carman",
    catalogueName: "carreras de carman",
  },
} satisfies IMyloCardEntry;
