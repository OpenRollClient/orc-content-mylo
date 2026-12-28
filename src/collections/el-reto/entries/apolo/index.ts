import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Apolo",
    es: "Apolo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [
    "Silence one permanent on either side, including a Gold card, for the current turn.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["AllPlay"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "apolo_el_reto",
    catalogueName: "APOLO",
  },
} satisfies IMyloLocalCardEntry;
