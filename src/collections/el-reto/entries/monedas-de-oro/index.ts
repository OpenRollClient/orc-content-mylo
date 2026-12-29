import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Monedas De Oro",
    es: "Monedas De Oro",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["draw", "resource-cost", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["ActiveGold", "Unique", "Flash"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      activationCosts: [{ kind: "pay-self-gold", amount: 1 }],
      operations: [{ kind: "draw", amount: 1, fromZones: "castle" }],
    },
  ],
  source: {
    legacyId: "monedas_de_oro_el_reto",
    catalogueName: "MONEDAS DE ORO",
  },
} satisfies IMyloLocalCardEntry;
