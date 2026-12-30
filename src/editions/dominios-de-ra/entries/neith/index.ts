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
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: ["Ra #191. Your armed Allies gain one Force and cannot be blocked."],
  abilityTextEs: "Si Neith porta un Arma, es Imbloqueable.",
  flavorText:
    "Diosa guerrera y de la raza. Protege a Osiris, Ra y al faraón, a quienes defiende con su arco; sus flechas adormecen a los malos espíritus.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        requiresWeapon: 1,
        forceDelta: 1,
        cardFlags: ["Unblockable"],
      },
    ],
  },
  source: {
    recordId: 1830,
    torSlug: "neith",
    catalogueName: "neith",
  },
} satisfies IMyloCardEntry;
