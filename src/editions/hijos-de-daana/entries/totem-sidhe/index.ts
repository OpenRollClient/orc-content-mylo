import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Totem Sidhe",
    es: "Totem Sidhe",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes pagar 4 de Oro para barajar uno de tus Aliados.",
  flavorText:
    "Los elfos levantaron su reino lejos de los ojos humanos, que han sido demasiado contaminados por la lujuria y el deseo de riquezas como para ver tal maravilla.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 4,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 9001,
    torSlug: "totem_sidhe",
    catalogueName: "totem sidhe",
  },
} satisfies IMyloCardEntry;
