import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "250",
  name: {
    en: "Bridei",
    es: "Bridei",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Bridei sale del juego, tu oponente destruye uno de sus Aliados.",
  flavorText:
    "Si la tierra se vuelve caos, él será quien cabalgue al abismo, no importa si tiene que llevar a una nación al desastre.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9107,
    torSlug: "bridei",
    catalogueName: "bridei",
  },
} satisfies IMyloCardEntry;
