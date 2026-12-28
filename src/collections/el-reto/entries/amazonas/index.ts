import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Amazonas",
    es: "Amazonas",
  },
  kind: "ally",
  lineage: "none",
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
        amount: 0,
        setCost: 0,
        condition: {
          kind: "min-zone-count",
          count: 1,
          side: "any",
          zones: ["InPlay"],
          cardNameKey: "amazonas",
        },
      },
    ],
  },
  source: {
    legacyId: "amazonas_el_reto",
    catalogueName: "AMAZONAS",
  },
} satisfies IMyloLocalCardEntry;
