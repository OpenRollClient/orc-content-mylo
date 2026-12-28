import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Hefesto",
    es: "Hefesto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    legacyId: "hefesto_el_reto",
    catalogueName: "HEFESTO",
  },
} satisfies IMyloLocalCardEntry;
