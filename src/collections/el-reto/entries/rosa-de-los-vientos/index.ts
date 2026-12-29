import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Rosa De Los Vientos",
    es: "Rosa De Los Vientos",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [],
  source: {
    legacyId: "rosa_de_los_vientos_el_reto",
    catalogueName: "ROSA DE LOS VIENTOS",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 1,
          condition: {
            kind: "copies-in-play",
            count: 2,
            cardNameKey: "rosa-de-los-vientos",
            side: "own",
          },
        },
        {
          kind: "mill-opponent",
          amount: 1,
          condition: {
            kind: "copies-in-play",
            count: 3,
            cardNameKey: "rosa-de-los-vientos",
            side: "own",
          },
        },
      ],
    },
  ],
  rules: {
    flags: ["ActiveGold"],
  },
} satisfies IMyloLocalCardEntry;
