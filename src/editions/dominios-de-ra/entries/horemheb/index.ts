import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Horemheb",
    es: "Horemheb",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, debes destruir uno de tus Aliados. Si Horemheb hace daño al Mazo Castillo oponente, éste debe destruir una de sus cartas que no sea Oro.",
  flavorText:
    "El poderoso general no tendrá compasión con sus enemigos, extranjeros, egipcios... Ni siquiera hermanos.",
  behavior: [
    {
      trigger: "vigil-start",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["AnyNonGold"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1841,
    torSlug: "horemheb",
    catalogueName: "horemheb",
  },
} satisfies IMyloCardEntry;
