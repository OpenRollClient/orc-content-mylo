import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Viracocha",
    es: "Viracocha",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "The chosen opposing ally cannot attack or block for the remainder of this Mythos turn.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          protectionFlags: ["CannotAttack", "CannotBlock"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "viracocha_el_reto",
    catalogueName: "VIRACOCHA",
  },
} satisfies IMyloLocalCardEntry;
