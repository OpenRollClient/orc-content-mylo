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
  behavior: [],
  deferredReason:
    "Requires locking bearer Force against all Force modifiers alongside suppressing bearer abilities while attached.",
  source: {
    recordId: 9261,
    torSlug: "sedienta",
    catalogueName: "sedienta",
  },
} satisfies IMyloCardEntry;
