import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "324",
  name: {
    en: "Kush",
    es: "Kush",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tus Armas son Indestructibles e Indesterrables.",
  flavorText:
    "El rey de Etiopía soportó el ataque Asirio y decidió destrozar a sus antiguos tiranos. Es hora que tiemblen los poderosos.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Weapon"],
        cardFlags: ["Indestructible", "Unbanishable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9311,
    torSlug: "kush",
    catalogueName: "kush",
  },
} satisfies IMyloCardEntry;
