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
  abilityFamilies: ["search", "move-or-reorder"],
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
          toZone: "graveyard",
          target: {
            side: "opposing",
            area: "single",
            lineage: "dragon",
            flags: [],
            kindFlags: ["Ally"],
          },
          optional: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "matador_de_dragones_el_reto",
    catalogueName: "MATADOR DE DRAGONES",
  },
} satisfies IMyloLocalCardEntry;
