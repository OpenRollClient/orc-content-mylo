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
  printedKeywords: [],
  abilityFamilies: ["search", "generate-resource", "move-or-reorder"],
  abilityNotes: [
    "In Mythos, search your Castle for five Gold cards or all remaining Gold if fewer. Move those cards to your reserve, then shuffle your Castle. These are permanent cards from your own deck.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 5,
          minCount: 5,
          fromZones: "castle",
          toZone: "reserve",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Gold"],
            flags: ["IncludeGold"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "oraculo_de_delfos_el_reto",
    catalogueName: "ORACULO DE DELFOS",
  },
} satisfies IMyloLocalCardEntry;
