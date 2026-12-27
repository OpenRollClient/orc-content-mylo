import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Umm",
    es: "Umm",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Umm esté en juego, tus demás Aliados de raza Sacerdote no pueden ser barajados.",
  flavorText:
    "Madre de madres, mujer de mujeres, protectora de los niños del Nilo.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "priest",
        excludeSelf: 1,
        combatFlags: ["CannotBeShuffled"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1851,
    torSlug: "umm",
    catalogueName: "umm",
  },
} satisfies IMyloCardEntry;
