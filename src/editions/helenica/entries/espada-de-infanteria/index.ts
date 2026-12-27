import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Espada de Infanteria",
    es: "Espada de Infanteria",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Su portador gana 2 a la fuerza y puede portar un arma extra.",
  flavorText:
    "Noble y pequeña, excelente para los enfrentamientos cuerpo a cuerpo.",
  rules: {
    weaponCapacityBonus: 1,
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1646,
    torSlug: "espada-de-infanteria",
    catalogueName: "espada de infanteria",
  },
} satisfies IMyloCardEntry;
