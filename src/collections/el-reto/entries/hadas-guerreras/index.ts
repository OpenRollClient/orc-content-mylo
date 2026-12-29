import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Hadas Guerreras",
    es: "Hadas Guerreras",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "When this Ally attacks, your Allies become unblockable for the turn.",
  ],
  source: {
    legacyId: "hadas_guerreras_el_reto",
    catalogueName: "HADAS GUERRERAS",
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
