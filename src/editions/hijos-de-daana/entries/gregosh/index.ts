import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Gregosh",
    es: "Gregosh",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Gregosh pueda ser declarado atacante debes pagar 3 de Oro.",
  flavorText:
    "Seres serviciales cuidan los hogares de sus maestros, sólo piden pan y cerveza a cambio de sus servicios.",
  rules: {
    attackCosts: [
      {
        kind: "gold",
        amount: 3,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9008,
    torSlug: "gregosh",
    catalogueName: "gregosh",
  },
} satisfies IMyloCardEntry;
