import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Goblins",
    es: "Goblins",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Only the opposing blocker assigned to this attacker loses one Force for the rest of the turn.",
  ],
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          binding: "event-card",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "goblins_el_reto",
    catalogueName: "GOBLINS",
  },
} satisfies IMyloLocalCardEntry;
