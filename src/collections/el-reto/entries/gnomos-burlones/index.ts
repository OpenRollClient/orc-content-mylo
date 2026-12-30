import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Gnomos Burlones",
    es: "Gnomos Burlones",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "resource-cost", "search", "move-or-reorder", "look-or-reveal"],
  abilityNotes: [],
  rules: {
    combat: {
      playCost: {
        kind: "destroy",
        maxTargetForce: null,
        amount: 1,
        asCost: 1,
        target: {
          side: "own",
          area: "single",
          lineage: "none",
          kindFlags: ["Ally"],
          flags: ["ExcludeSelf"],
        },
      },
    },
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "hand",
          revealSelection: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "faerie",
            minCost: 2,
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "gnomos_burlones_el_reto",
    catalogueName: "GNOMOS BURLONES",
  },
} satisfies IMyloLocalCardEntry;
