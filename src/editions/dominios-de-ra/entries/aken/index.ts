import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Aken",
    es: "Aken",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Aken puede atacar el turno en que entra en juego.",
  flavorText:
    "El botero del más allá, él y sólo él puede llevarte a la tierra de Osiris. Donde has de conocer los placeres de la tierra eterna.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [],
  source: {
    recordId: 1899,
    torSlug: "aken",
    catalogueName: "aken",
  },
} satisfies IMyloCardEntry;
