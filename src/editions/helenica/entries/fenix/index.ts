import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Fenix",
    es: "Fenix",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si Fénix está en tu Cementerio, puedes pagar su coste y ponerlo en tu Línea de Defensa.",
  flavorText:
    "De las tierras de orientes, el ave que se levanta de sus cenizas expande sus alas de fuego, en un ciclo infinito.",
  rules: {
    flags: ["Exhume"],
  },
  behavior: [],
  source: {
    recordId: 1592,
    torSlug: "fenix",
    catalogueName: "fenix",
  },
} satisfies IMyloCardEntry;
