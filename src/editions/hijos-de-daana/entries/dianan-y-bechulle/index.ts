import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Dianan y Bechulle",
    es: "Dianan y Bechulle",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Dianan y Bechulle gana 1 a la fuerza por cada Dianan y Bechulle en juego.",
  flavorText:
    "¡Nosotras haremos un gran ejército de pastos y árboles, serán el terror de los fomores.",
  behavior: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 1,
        lineage: "none",
        includeOpponents: 1,
      },
    ],
  },
  source: {
    recordId: 8895,
    torSlug: "dianan_y_bechulle",
    catalogueName: "dianan y bechulle",
  },
} satisfies IMyloCardEntry;
