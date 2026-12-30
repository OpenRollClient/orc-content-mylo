import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Lothar",
    es: "Lothar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "response-play",
      responseTriggers: ["final-phase"],
      triggerFilter: { side: "any" },
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
            destroyedThisTurn: 1,
          },
          fromZones: "graveyard",
          toZone: "defense",
          placement: "free-play",
          freePlayForOwner: 1,
          invokeTrigger: "enter",
        },
      ],
    },
  ],
  source: {
    legacyId: "lothar_el_reto",
    catalogueName: "LOTHAR",
  },
} satisfies IMyloLocalCardEntry;
