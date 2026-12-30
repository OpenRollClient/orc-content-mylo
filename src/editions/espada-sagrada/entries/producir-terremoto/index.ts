import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Trigger Earthquake",
    es: "Producir Terremoto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill", "protection"],
  abilityNotes: ["Each player mills 4 from their Castle.", "This effect cannot be canceled."],
  abilityTextEs: "Cada jugador bota 3 cartas. Producir Terremoto no puede ser anulado.",
  flavorText: "Conoce el pulso de la tierra, sólo así derrumbaras a los más poderosos.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 4,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  source: {
    recordId: 1408,
    torSlug: "producir-terremoto",
    catalogueName: "producir terremoto",
    unityArtworkId: 532,
  },
} satisfies IMyloCardEntry;
