import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Tentenvilu-coicoivilu",
    es: "Tentenvilu-coicoivilu",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  source: {
    legacyId: "tentenvilu_-_coicoivilu_el_reto",
    catalogueName: "TENTENVILU-COICOIVILU",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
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
} satisfies IMyloLocalCardEntry;
