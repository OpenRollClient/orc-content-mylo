import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Bruja Carabusse",
    es: "Bruja Carabusse",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          duration: "permanent",
          protectionFlags: ["CannotBlock"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "bruja_carabusse_el_reto",
    catalogueName: "BRUJA CARABUSSE",
  },
} satisfies IMyloLocalCardEntry;
