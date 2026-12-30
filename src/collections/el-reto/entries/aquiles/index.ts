import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Aquiles",
    es: "Aquiles",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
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
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["RequiresBlocking"],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  rules: { flags: ["BattleOnly"] },
  source: {
    legacyId: "aquiles_el_reto",
    catalogueName: "AQUILES",
  },
} satisfies IMyloLocalCardEntry;
