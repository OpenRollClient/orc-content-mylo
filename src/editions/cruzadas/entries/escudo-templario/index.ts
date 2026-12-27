import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Escudo Templario",
    es: "Escudo Templario",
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
    "El portador de Escudo Templario puede bloquear a más de un aliado oponente hasta agotar su fuerza.",
  flavorText:
    "Juro proteger al débil, vivir una vida honesta, hacer de la justicia mi vida.",
  rules: {
    bearer: {
      splitBlockForce: 1,
    },
  },
  behavior: [],
  source: {
    recordId: 8762,
    torSlug: "escudo_templario",
    catalogueName: "escudo templario",
  },
} satisfies IMyloCardEntry;
