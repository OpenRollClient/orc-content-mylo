import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "129",
  name: {
    en: "Tormenta de Fuego",
    es: "Tormenta de Fuego",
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
    "En respuesta a bajar un Aliado, juega Tormenta de Fuego para que no pueda ser destruido hasta el final del juego.",
  flavorText:
    "Desataré mi ira sobre los mortales, sere más poderoso que los dioses, seré despiadado, ¡seré eterno!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["EnteredThisTurn"],
          },
          duration: "permanent",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 1641,
    torSlug: "tormenta-de-fuego",
    catalogueName: "tormenta de fuego",
  },
} satisfies IMyloCardEntry;
