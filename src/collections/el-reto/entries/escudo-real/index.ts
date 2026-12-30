import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Escudo Real",
    es: "Escudo Real",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "mega-real",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "move-or-reorder"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      { condition: "bearer", amount: 2, lineage: "none" },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          dynamicAmount: "bearer-force",
          exactCount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Any"],
            flags: ["IncludeGold"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    legacyId: "escudo_real_el_reto",
    catalogueName: "ESCUDO REAL",
  },
} satisfies IMyloLocalCardEntry;
