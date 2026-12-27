import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Falcata",
    es: "Falcata",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Falcata es Imbloqueable.",
  flavorText:
    "Creada por los Etruscos, en manos de los grandes Celtiberos fue tan poderosa y temida, que muchos soldados huían sólo al verla.",
  rules: {
    flags: ["BearerUnblockable"],
  },
  behavior: [],
  source: {
    recordId: 8996,
    torSlug: "falcata",
    catalogueName: "falcata",
  },
} satisfies IMyloCardEntry;
