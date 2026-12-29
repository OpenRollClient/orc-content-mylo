import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Oraculo De Delfos",
    es: "Oraculo De Delfos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["generate-resource", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 5,
          goldMode: "virtual-pool",
        },
      ],
    },
  ],
  source: {
    legacyId: "oraculo_de_delfos_el_reto",
    catalogueName: "ORACULO DE DELFOS",
  },
} satisfies IMyloLocalCardEntry;
