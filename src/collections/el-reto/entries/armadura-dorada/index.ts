import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Armadura Dorada",
    es: "Armadura Dorada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "cancel-or-suppress", "banish"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      { condition: "bearer", amount: 1, lineage: "none" },
    ],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [{ kind: "counter-play", amount: 0 }],
      activationCosts: [{ kind: "banish-self", amount: 1 }],
      triggerFilter: {
        side: "any",
        kindFlags: ["Talisman", "Totem"],
        maxCost: 3,
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    legacyId: "armadura_dorada_el_reto",
    catalogueName: "ARMADURA DORADA",
  },
} satisfies IMyloLocalCardEntry;
