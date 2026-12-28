import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Poseidon",
    es: "Poseidon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 1,
          fromZones: "castle",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "poseidon_el_reto",
    catalogueName: "POSEIDON",
  },
} satisfies IMyloLocalCardEntry;
