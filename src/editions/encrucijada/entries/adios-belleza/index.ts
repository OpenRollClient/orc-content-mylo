import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "265",
  name: {
    en: "Adios Belleza",
    es: "Adios Belleza",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: ["Suppress one card in play and all copies for the turn."],
  abilityTextEs: "Una carta en juego y todas sus copias pierden su habilidad hasta la fase final",
  flavorText:
    "Cleopatra ha dejado este mundo, su belleza eterna será el recuerdo mas preciado del mundo antiguo. Que sus negros ojos sean nuestra guía para un dulce mañana.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
          fromZones: ["AllPlay"],
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold", "MatchChosenName"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9252,
    torSlug: "adios_belleza",
    catalogueName: "adios belleza",
  },
} satisfies IMyloCardEntry;
