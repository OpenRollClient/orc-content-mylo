import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Arco y Flechas Dorios",
    es: "Arco y Flechas Dorios",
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
    "El portador de Arco y Flechas Dorios no puede ser desterrado.",
  flavorText:
    "La esperanza de un mundo mejor cae como una mosca bajo las flechas de los tiranos.",
  rules: {
    protectionFlags: ["BearerUnbanishable"],
  },
  behavior: [],
  source: {
    recordId: 1725,
    torSlug: "arco-y-flechas-dorios",
    catalogueName: "arco y flechas dorios",
  },
} satisfies IMyloCardEntry;
