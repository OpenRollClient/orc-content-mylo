import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Urano",
    es: "Urano",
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
    "En respuesta a bajar un Aliado, busca una copia de ese Aliado en tu Mazo Catillo y ponlo en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "El universo tuvo un hijo, de la tierra al espacio, su nombre fue adorado por todos.",
  behavior: [],
  deferredReason:
    "Requires searching own Castle specifically for another copy matching the entering Ally cardNameKey (TargetFlags has MatchSelfName/MatchChosenName but no MatchTargetName).",
  source: {
    recordId: 1565,
    torSlug: "urano",
    catalogueName: "urano",
  },
} satisfies IMyloCardEntry;
