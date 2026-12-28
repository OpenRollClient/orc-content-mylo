import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Guerrero Jaguar",
    es: "Guerrero Jaguar",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["SelfOnly"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "guerrero_jaguar_el_reto",
    catalogueName: "GUERRERO JAGUAR",
  },
} satisfies IMyloLocalCardEntry;
