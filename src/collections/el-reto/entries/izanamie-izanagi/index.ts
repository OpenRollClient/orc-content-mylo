import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Izanamie Izanagi",
    es: "Izanamie Izanagi",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "look-or-reveal"],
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
          target: {
            side: "own",
            area: "single",
            lineage: "dragon",
            flags: [],
            kindFlags: ["Ally"],
          },
          revealSelection: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "izanamie_izanagi_el_reto",
    catalogueName: "IZANAMIE IZANAGI",
  },
} satisfies IMyloLocalCardEntry;
