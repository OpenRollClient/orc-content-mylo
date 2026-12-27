import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "361",
  name: {
    en: "Martillo Pesado",
    es: "Martillo Pesado",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de martillo pesado solo puede ser Agrupado si pagas 3 Oros.",
  flavorText:
    "El arma de un campeon debe ser usada con sabiduria hermano, no olvides tu mision.",
  behavior: [],
  deferredReason:
    "Prevents equipped bearer from regrouping unless controller pays 3 Gold (no optional paid-regroup prompt on bearer).",
  source: {
    recordId: 9218,
    torSlug: "martillo_pesado",
    catalogueName: "martillo pesado",
  },
} satisfies IMyloCardEntry;
