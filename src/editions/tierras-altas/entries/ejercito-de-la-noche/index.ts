import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "258",
  name: {
    en: "Ejercito de la Noche",
    es: "Ejercito de la Noche",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye 1 carta Indestructible que no sea una carta Oro. En la Fase Final, roba 1 carta.",
  flavorText:
    "Se han levantado, los no muertos de las tierras altas, conducidos por los magos oscuros y los hechiceros del norte : sólo un grupo de campeones detendrá este río de maldad.",
  behavior: [],
  deferredReason:
    "Destroying specifically an Indestructible non-Gold card (bypassing Indestructible) plus a delayed End-of-Turn draw from a resolved Talisman.",
  source: {
    recordId: 9115,
    torSlug: "ejercito_de_la_noche",
    catalogueName: "ejercito de la noche",
  },
} satisfies IMyloCardEntry;
