import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "339",
  name: {
    en: "Montañés",
    es: "Montañés",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: ["Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Montañes es Indestructible.",
  flavorText:
    "Más allá del dominio de cualquier rey, más allá de la presión de cualquier enemigo, se levanta una clase de hombre tan duro como el invierno y tan valiente como las llamas del verano",
  rules: {
    flags: ["Indestructible"],
  },
  source: {
    recordId: 9196,
    torSlug: "montanes",
    catalogueName: "montaes",
  },
} satisfies IMyloCardEntry;
