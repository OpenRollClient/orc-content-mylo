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
  abilityFamilies: ["draw", "mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "draw", amount: 2, fromZones: "castle" },
        { kind: "mill-self", amount: 1 },
      ],
    },
  ],
  source: {
    legacyId: "poseidon_el_reto",
    catalogueName: "POSEIDON",
  },
} satisfies IMyloLocalCardEntry;
