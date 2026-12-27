import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Bruja Gris",
    es: "Bruja Gris",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Bruja Gris esté en tu Línea de defensa, un Aliado oponente en Línea de Ataque no podrá ser agrupado.",
  flavorText:
    "Una mujer ajusta cuentas con aquellos que la dejaron atrás: los humanos son mal agradecidos y crueles.",
  behavior: [],
  deferredReason:
    "Needs single-target continuous CannotRegroup lock bound to Bruja Gris remaining in Defense line.",
  source: {
    recordId: 9022,
    torSlug: "bruja_gris",
    catalogueName: "bruja gris",
  },
} satisfies IMyloCardEntry;
