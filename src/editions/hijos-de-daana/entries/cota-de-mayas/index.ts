import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Cota de Mayas",
    es: "Cota de Mayas",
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
    "El portador de Cota de Mayas no puede ser afectado por Talismanes.",
  flavorText:
    "Excelente contra armas de madera y flechas, eso podría salvar tu vida.",
  rules: {
    flags: ["BearerTalismanProtected"],
  },
  behavior: [],
  source: {
    recordId: 8995,
    torSlug: "cota_de_mayas",
    catalogueName: "cota de mayas",
  },
} satisfies IMyloCardEntry;
