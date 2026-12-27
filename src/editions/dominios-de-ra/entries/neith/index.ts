import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Neith",
    es: "Neith",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Neith porta un Arma, es Imbloqueable.",
  flavorText:
    "Diosa guerrera y de la raza. Protege a Osiris, Ra y al faraón, a quienes defiende con su arco; sus flechas adormecen a los malos espíritus.",
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 0,
        lineage: "none",
        flags: ["GrantsUnblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1830,
    torSlug: "neith",
    catalogueName: "neith",
  },
} satisfies IMyloCardEntry;
