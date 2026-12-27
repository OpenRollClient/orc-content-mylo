import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "296",
  name: {
    en: "Min",
    es: "Min",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros y descartar una carta al azar de tu Mano para que barajes tantas cartas como coste tenga esa carta.",
  flavorText:
    "El poderoso dios de la virilidad acompaña a los hombres desde su nacimiento hasta su final. En Egipto la belleza masculina es tan importante como la femenina.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
          random: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "selected-cost",
        },
      ],
      condition: {
        kind: "min-zone-count",
        zones: ["Hand"],
        side: "own",
        count: 1,
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9283,
    torSlug: "min",
    catalogueName: "min",
  },
} satisfies IMyloCardEntry;
