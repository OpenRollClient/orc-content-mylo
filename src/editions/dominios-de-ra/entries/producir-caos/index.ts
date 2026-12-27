import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Producir Caos",
    es: "Producir Caos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 10,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tu oponente debe botar 12 cartas de su Mazo Castillo.",
  flavorText:
    "Bastel, dame tu fuerza, seré una sola con el viento y la tierra, ¡el caos es parte de la naturaleza!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 12,
        },
      ],
    },
  ],
  source: {
    recordId: 1880,
    torSlug: "producir-caos",
    catalogueName: "producir caos",
  },
} satisfies IMyloCardEntry;
