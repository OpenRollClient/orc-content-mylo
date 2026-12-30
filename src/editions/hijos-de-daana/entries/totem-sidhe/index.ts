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
  cost: 3,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: ["draw", "discard"],
  abilityNotes: [],
  abilityTextEs: "En tu Fase de Vigilia puedes pagar 4 de Oro para barajar uno de tus Aliados.",
  flavorText:
    "Los elfos levantaron su reino lejos de los ojos humanos, que han sido demasiado contaminados por la lujuria y el deseo de riquezas como para ver tal maravilla.",
  rules: { flags: ["Errante"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          select: 1,
          fromZones: ["Hand"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "discard-cards",
          amount: 1,
          opponentChooses: 1,
          fromZones: ["Hand"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        { kind: "draw", amount: 1 },
        {
          kind: "draw",
          amount: 1,
          target: { side: "opposing", area: "single", lineage: "none", flags: [] },
        },
      ],
    },
  ],
  source: {
    recordId: 9001,
    torSlug: "totem_sidhe",
    catalogueName: "totem sidhe",
  },
} satisfies IMyloCardEntry;
