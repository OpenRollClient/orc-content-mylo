import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "El Alicanto",
    es: "El Alicanto",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          dynamicAmount: "own-hand-count",
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    legacyId: "el_alicanto_el_reto",
    catalogueName: "EL ALICANTO",
  },
} satisfies IMyloLocalCardEntry;
