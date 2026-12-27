import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Exilio",
    es: "Exilio",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destierra un Aliado y roba una carta.",
  flavorText:
    "Lejos de Irlanda, la isla sagrada, no hay mucho… Sólo dolor y soledad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 8976,
    torSlug: "exilio",
    catalogueName: "exilio",
  },
} satisfies IMyloCardEntry;
