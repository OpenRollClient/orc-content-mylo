import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "La Quimera",
    es: "La Quimera",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [
    "In Mythos this private inspection happens on entry. The Castle order stays fixed.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
          fromZones: "castle",
          inspectOnly: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "la_quimera_el_reto",
    catalogueName: "LA QUIMERA",
  },
} satisfies IMyloLocalCardEntry;
