import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Amazonas",
    es: "Amazonas",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost"],
  abilityNotes: [],
  rules: {
    costModifiers: [
      {
        selfOnly: 1,
        side: "own",
        kindFlags: ["Ally"],
        lineage: "none",
        amount: -1,
        condition: {
          kind: "min-zone-count",
          count: 2,
          side: "own",
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      },
    ],
  },
  source: {
    legacyId: "amazonas_el_reto",
    catalogueName: "AMAZONAS",
  },
} satisfies IMyloLocalCardEntry;
