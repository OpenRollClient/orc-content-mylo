import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Merlin",
    es: "Merlin",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "play-permission"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            lineage: "knight",
            flags: [],
            kindFlags: ["Ally"],
          },
          placement: "free-play",
          invokeTrigger: "enter",
        },
      ],
    },
  ],
  source: {
    legacyId: "merlin_el_reto",
    catalogueName: "MERLIN",
  },
} satisfies IMyloLocalCardEntry;
