import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Caballero Negro",
    es: "Caballero Negro",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "knight",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    legacyId: "caballero_negro_el_reto",
    catalogueName: "CABALLERO NEGRO",
  },
} satisfies IMyloLocalCardEntry;
