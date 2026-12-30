import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "El Basajaun",
    es: "El Basajaun",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "other-enters",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          select: 1,
          amount: 1,
          maxCount: 1,
          minCount: 0,
          exactCount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      triggerFilter: { side: "own", lineage: "faerie", kindFlags: ["Ally"] },
    },
  ],
  source: {
    legacyId: "el_basajaun_el_reto",
    catalogueName: "EL BASAJAUN",
  },
} satisfies IMyloLocalCardEntry;
