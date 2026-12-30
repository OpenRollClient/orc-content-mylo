import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Matador De Dragones",
    es: "Matador De Dragones",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "banished",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        { kind: "mill-opponent", amount: 2 },
      ],
    },
  ],
  source: {
    legacyId: "matador_de_dragones_el_reto",
    catalogueName: "MATADOR DE DRAGONES",
  },
} satisfies IMyloLocalCardEntry;
