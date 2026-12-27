import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Refugiados",
    es: "Refugiados",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En respuesta a finalizar tu turno, puedes agrupar un Aliado",
  flavorText:
    "Desde el oriente llegan quienes escapan de los terribles Persas.",
  behavior: [],
  deferredReason:
    "Requires an EndTurn Talisman response window after combat to regroup an Ally.",
  source: {
    recordId: 1633,
    torSlug: "refugiados",
    catalogueName: "refugiados",
  },
} satisfies IMyloCardEntry;
