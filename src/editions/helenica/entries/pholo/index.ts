import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Pholo",
    es: "Pholo",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Pholo para bajar un Aliado reduciendo su coste en 1.",
  flavorText:
    "El noble centauro morirá injustamente, su destino fue escrito en las estrellas.",
  behavior: [],
  deferredReason:
    "Requires a single next-Ally -1 cost discount rather than a whole-turn ModifyCost aura.",
  source: {
    recordId: 1695,
    torSlug: "pholo",
    catalogueName: "pholo",
  },
} satisfies IMyloCardEntry;
