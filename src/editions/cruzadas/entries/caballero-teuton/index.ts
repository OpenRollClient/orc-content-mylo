import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Caballero Teuton",
    es: "Caballero Teuton",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: ["Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Caballero Teutón no puede ser destruido.",
  flavorText:
    "Lucharán en todos los frentes contra enemigos eternos, aun contra ejércitos completos, todo por la fe, la gloria y el arte de la guerra.",
  rules: {
    flags: ["Indestructible"],
  },
  source: {
    recordId: 8753,
    torSlug: "caballero_teuton",
    catalogueName: "caballero teuton",
  },
} satisfies IMyloCardEntry;
