import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "275",
  name: {
    en: "Eclipse",
    es: "Eclipse",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo puede ser portada por un Aliado oponente. Para que el Aliado sea declarado Atacante, tu oponente debe botar 4 cartas.",
  flavorText:
    "El hacha doble más filosa de esta tierra, en mis manos será mejor que un ejército.",
  rules: {
    equipGate: {
      lineage: "none",
      side: "opposing",
    },
    bearer: {
      attackMill: 4,
    },
  },
  behavior: [],
  source: {
    recordId: 9132,
    torSlug: "eclipse",
    catalogueName: "eclipse",
  },
} satisfies IMyloCardEntry;
