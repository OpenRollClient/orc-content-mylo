import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Casa de Hestia",
    es: "Casa de Hestia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Casa de Hestia esté en juego, tus oros no pueden ser destruidos.",
  flavorText: "Templo a la virginidad y pureza de la mujer.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Gold"],
        cardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1654,
    torSlug: "casa-de-hestia",
    catalogueName: "casa de hestia",
  },
} satisfies IMyloCardEntry;
