import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "182",
  name: {
    en: "Epimeteo",
    es: "Epimeteo",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Epimeteo está en tu Cementerio, puedes pagar 2 de oro para ponerlo en tu mano.",
  flavorText:
    "El padre de la humanidad, esconde su existencia en los oscuros salones de su castillo.",
  behavior: [
    {
      trigger: "while-in-graveyard",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1694,
    torSlug: "epimeteo",
    catalogueName: "epimeteo",
  },
} satisfies IMyloCardEntry;
