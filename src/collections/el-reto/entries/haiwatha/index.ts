import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "113",
  name: {
    en: "Haiwatha",
    es: "Haiwatha",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Mythos returns one other card of any kind from your own Graveyard to your hand."],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          privateSelection: 1,
          fromZones: "graveyard",
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Any"],
            flags: ["IncludeGold", "ExcludeSelf"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "haiwatha_el_reto",
    catalogueName: "HAIWATHA",
  },
} satisfies IMyloLocalCardEntry;
