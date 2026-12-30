import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Brujo Chilote",
    es: "Brujo Chilote",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "resource-cost"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      unlimitedUses: 1,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          fromZones: ["Attack", "Defense"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    legacyId: "brujo_chilote_el_reto",
    catalogueName: "BRUJO CHILOTE",
  },
} satisfies IMyloLocalCardEntry;
