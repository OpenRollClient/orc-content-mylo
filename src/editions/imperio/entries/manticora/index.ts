import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Manticora",
    es: "Manticora",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente baje un Aliado, puedes pagar su coste para destruirlo.",
  flavorText:
    "La bestia vive en los bosques, espera por carne humana para alimentar a sus cachorros.",
  behavior: [],
  deferredReason:
    "Charge the pending opposing Ally's cost during the response to its play.",
  source: {
    recordId: 8811,
    torSlug: "manticora",
    catalogueName: "manticora",
  },
} satisfies IMyloCardEntry;
