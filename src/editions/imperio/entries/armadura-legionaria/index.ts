import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Armadura Legionaria",
    es: "Armadura Legionaria",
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
    "Si el portador de Armadura Legionaria es un Aliado de Raza Héroe puede bloquear a más de un Aliado. Si el portador de Armadura Legionaria es de otra Raza, puede bloquear hasta 2 Aliados.",
  flavorText:
    "Ligera y práctica, un soldado romano ha de valer más que circo de enemigo.",
  rules: {
    bearer: {
      maxBlockCount: 2,
      multiBlockLineage: "hero",
    },
  },
  behavior: [],
  source: {
    recordId: 8827,
    torSlug: "armadura_legionaria",
    catalogueName: "armadura legionaria",
  },
} satisfies IMyloCardEntry;
