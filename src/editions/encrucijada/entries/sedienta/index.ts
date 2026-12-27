import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "274",
  name: {
    en: "Sedienta",
    es: "Sedienta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Sedienta pierde su habilidad y no puede recibir modificadores de fuerza.",
  flavorText:
    "Mi arma esta hecha de los huesos de un antiguo dios Etiope, la robé y ahora obedece mi comando. No olvides mi nombre: Dario, el conquistador.",
  rules: {
    bearer: {
      printedForceOnly: 1,
      suppressAbilities: 1,
    },
  },
  behavior: [],
  source: {
    recordId: 9261,
    torSlug: "sedienta",
    catalogueName: "sedienta",
  },
} satisfies IMyloCardEntry;
