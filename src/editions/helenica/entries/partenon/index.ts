import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Partenon",
    es: "Partenon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Partenón esté en juego, tus armas no podrán ser destruidas.",
  flavorText: "Una de las obras más perfectas de la antigüedad.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Weapon"],
        cardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1655,
    torSlug: "partenon",
    catalogueName: "partenon",
  },
} satisfies IMyloCardEntry;
