import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Centauro",
    es: "Centauro",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  source: {
    legacyId: "centauro_el_reto",
    catalogueName: "CENTAURO",
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["SelfOnly"],
          },
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
