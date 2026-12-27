import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Cazador Oscuro",
    es: "Cazador Oscuro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye un Arma o un Tótem que modifique la fuerza de uno de tus Aliados.",
  flavorText:
    "Los impacibles señores de la oscuridad utilizan este hechizo para aniquilar a los rebeldes y a los insurrectos.",
  behavior: [],
  deferredReason:
    "Needs target predicate matching Weapons or Totems that modify the Force of controller Allies.",
  source: {
    recordId: 8983,
    torSlug: "cazador_oscuro",
    catalogueName: "cazador oscuro",
  },
} satisfies IMyloCardEntry;
