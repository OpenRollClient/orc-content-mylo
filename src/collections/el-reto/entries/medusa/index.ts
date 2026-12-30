import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Medusa",
    es: "Medusa",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions", "cancel-or-suppress"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["AllPlay"],
          },
          duration: "while-source-in-play",
        },
        {
          kind: "grant-flags",
          amount: 1,
          binding: "selection",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["AllPlay"],
          },
          duration: "while-source-in-play",
          protectionFlags: ["CannotAttack", "CannotBlock"],
        },
      ],
    },
  ],
  source: {
    legacyId: "medusa_el_reto",
    catalogueName: "MEDUSA",
  },
} satisfies IMyloLocalCardEntry;
