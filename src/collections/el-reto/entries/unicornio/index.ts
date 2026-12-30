import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Unicornio",
    es: "Unicornio",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      condition: {
        kind: "min-zone-count",
        side: "own",
        zones: ["GoldPlay"],
        kindFlags: ["Gold"],
        count: 3,
      },
      operations: [],
    },
    {
      trigger: "activate",
      goldCost: 0,
      oncePerName: 1,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Ally"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "unicornio_el_reto",
    catalogueName: "UNICORNIO",
  },
} satisfies IMyloLocalCardEntry;
