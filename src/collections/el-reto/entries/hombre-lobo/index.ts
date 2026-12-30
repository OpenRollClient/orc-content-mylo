import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Hombre Lobo",
    es: "Hombre Lobo",
  },
  kind: "ally",
  lineage: "lycanthrope",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["resource-cost"],
  abilityNotes: [],
  source: {
    legacyId: "hombre_lobo_el_reto",
    catalogueName: "HOMBRE LOBO",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-cost",
          amount: 0,
          nextPlayFree: 1,
          duration: "turn",
          target: {
            side: "own",
            area: "all",
            lineage: "lycanthrope",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
