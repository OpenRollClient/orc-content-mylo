import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Melusina",
    es: "Melusina",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  behavior: [
    {
      trigger: "other-enters",
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "permanent",
        },
      ],
    },
  ],
  abilityNotes: [],
  source: {
    legacyId: "melusina_el_reto",
    catalogueName: "MELUSINA",
  },
} satisfies IMyloLocalCardEntry;
