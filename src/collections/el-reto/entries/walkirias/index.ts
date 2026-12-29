import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Walkirias",
    es: "Walkirias",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["cancel-or-suppress", "uniqueness"],
  abilityNotes: [
    "Respond to an opposing play, including a counter attempt but excluding Gold. The deck may include one copy.",
  ],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["card-play", "counter-attempt"],
      triggerFilter: {
        side: "opposing",
      },
      operations: [
        {
          kind: "counter-play",
          amount: 1,
          toZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    legacyId: "walkirias_el_reto",
    catalogueName: "WALKIRIAS",
  },
} satisfies IMyloLocalCardEntry;
