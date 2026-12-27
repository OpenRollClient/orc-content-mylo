import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Espada Macedonia",
    es: "Espada Macedonia",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Su portador gana 1 a la fuerza y es imbloqueable.",
  flavorText:
    "Una de las mejores hojas en el mundo será mi guia en este oscuro mundo.",
  rules: {
    flags: ["BearerUnblockable"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1647,
    torSlug: "espada-macedonia",
    catalogueName: "espada macedonia",
  },
} satisfies IMyloCardEntry;
