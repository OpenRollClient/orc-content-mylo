import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Gente Roble",
    es: "Gente Roble",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: ["Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Gente Roble es Indestructible.",
  flavorText:
    "Tu vida es infinita y lenta, han testificado el auge y caída de muchos reyes.",
  rules: {
    flags: ["Indestructible"],
  },
  source: {
    recordId: 8942,
    torSlug: "gente_roble",
    catalogueName: "gente roble",
  },
} satisfies IMyloCardEntry;
