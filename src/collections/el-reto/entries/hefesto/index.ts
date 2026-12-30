import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Hefesto",
    es: "Hefesto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "look-or-reveal", "protection"],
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
          toZone: "hand",
          revealSelection: 1,
          protectNextPlay: "weapon",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Weapon"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "hefesto_el_reto",
    catalogueName: "HEFESTO",
  },
} satisfies IMyloLocalCardEntry;
