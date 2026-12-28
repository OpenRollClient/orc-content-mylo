import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Manuk",
    es: "Manuk",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "In Mythos, the first permanent loss occurs at your next regroup after entry. Lose one more Force at each of your regroups while this ally remains in play.",
  ],
  behavior: [
    {
      trigger: "regroup",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: -1,
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    legacyId: "manuk_el_reto",
    catalogueName: "MANUK",
  },
} satisfies IMyloLocalCardEntry;
