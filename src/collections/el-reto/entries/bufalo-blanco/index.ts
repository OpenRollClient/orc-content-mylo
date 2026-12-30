import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Bufalo Blanco",
    es: "Bufalo Blanco",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "turn",
        },
        { kind: "draw", amount: 1, timing: "turn-end" },
      ],
    },
  ],
  source: {
    legacyId: "bufalo_blanco_el_reto",
    catalogueName: "BUFALO BLANCO",
  },
} satisfies IMyloLocalCardEntry;
