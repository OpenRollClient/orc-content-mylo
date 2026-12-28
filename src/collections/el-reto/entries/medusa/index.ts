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
  abilityFamilies: ["resource-cost", "restrict-actions"],
  abilityNotes: [
    "The opposing Vigil response window precedes attack declarations in Mythos.",
  ],
  behavior: [
    {
      trigger: "response-play",
      responseTriggers: ["vigil-phase"],
      triggerFilter: {
        side: "opposing",
      },
      goldCost: 3,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          protectionFlags: ["CannotAttack"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "medusa_el_reto",
    catalogueName: "MEDUSA",
  },
} satisfies IMyloLocalCardEntry;
