import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Greatsword",
    es: "Mandoble",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "attack-or-block",
    "resource-cost",
  ],
  abilityNotes: [
    "Double the bearer's Force.",
    "Its attack requires a payment of 2 Gold.",
  ],
  abilityTextEs:
    "El portador de Mandoble duplica su fuerza y para atacar debe pagar 2 de oro.",
  flavorText:
    "La espada de un caballero no sólo es un arma, es un símbolo de su unión con el reino.",
  behavior: [],
  deferredReason:
    "Double the bearer's Force continuously and impose the Weapon's attack cost.",
  source: {
    recordId: 1420,
    torSlug: "mandoble",
    catalogueName: "mandoble",
    unityArtworkId: 544,
  },
} satisfies IMyloCardEntry;
