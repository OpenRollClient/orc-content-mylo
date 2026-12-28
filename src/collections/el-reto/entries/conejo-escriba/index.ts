import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Conejo Escriba",
    es: "Conejo Escriba",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [
    "Keep the opposing hand visible for the rest of the duel, including future draws.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          duration: "permanent",
          aura: {
            side: "opposing",
            revealHand: 1,
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "conejo_escriba_el_reto",
    catalogueName: "CONEJO ESCRIBA",
  },
} satisfies IMyloLocalCardEntry;
