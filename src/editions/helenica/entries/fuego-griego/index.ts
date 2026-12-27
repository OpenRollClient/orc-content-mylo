import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Fuego Griego",
    es: "Fuego Griego",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye un Tótem oponente.",
  flavorText: "El arma perfecta, cruel, viciosa… inteligente.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1639,
    torSlug: "fuego-griego",
    catalogueName: "fuego griego",
  },
} satisfies IMyloCardEntry;
