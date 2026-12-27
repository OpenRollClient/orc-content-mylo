import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Proteus",
    es: "Proteus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, todos los Aliados en juego cambian su fuerza por coste.",
  flavorText:
    "Mil caras tiene el ser primordial, asi mil formas tendrá el futuro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          dynamicAmount: "target-cost",
        },
      ],
    },
  ],
  source: {
    recordId: 1640,
    torSlug: "proteus",
    catalogueName: "proteus",
  },
} satisfies IMyloCardEntry;
