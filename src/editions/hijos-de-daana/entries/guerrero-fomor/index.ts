import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Guerrero Fomor",
    es: "Guerrero Fomor",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Guerrero Fomor puede atacar el turno que entra en juego.",
  flavorText:
    "Los guerreros de Balor recorren la tierra, destruyendo y rapiñando el mundo conocido.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [],
  source: {
    recordId: 8945,
    torSlug: "guerrero_fomor",
    catalogueName: "guerrero fomor",
  },
} satisfies IMyloCardEntry;
