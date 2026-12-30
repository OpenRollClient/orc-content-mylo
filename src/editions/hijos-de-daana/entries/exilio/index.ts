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
  cost: 4,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["banish", "draw", "uniqueness"],
  abilityNotes: ["Daana Anniversary. Unique. Banish one enemy Ally then draw one."],
  abilityTextEs: "Destierra un Aliado y roba una carta.",
  flavorText: "Lejos de Irlanda, la isla sagrada, no hay mucho… Sólo dolor y soledad.",
  rules: { flags: ["Unique"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        { kind: "draw", amount: 1, fromZones: "castle" },
      ],
    },
  ],
  source: {
    recordId: 8976,
    torSlug: "exilio",
    catalogueName: "exilio",
  },
} satisfies IMyloCardEntry;
