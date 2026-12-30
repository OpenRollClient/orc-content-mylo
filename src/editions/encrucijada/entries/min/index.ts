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
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [
    "choose-mode-or-name",
    "destroy",
    "discard",
    "move-or-reorder",
    "resource-cost",
  ],
  abilityNotes: [
    "Ra #196. Once per Vigil discard one card or destroy another friendly Ally. Recycle up to its cost from your Graveyard.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros y descartar una carta al azar de tu Mano para que barajes tantas cartas como coste tenga esa carta.",
  flavorText:
    "El poderoso dios de la virilidad acompaña a los hombres desde su nacimiento hasta su final. En Egipto la belleza masculina es tan importante como la femenina.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["ExcludeSelf"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                },
                {
                  kind: "move-card",
                  amount: 1,
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["IncludeGold"],
                    lineage: "none",
                    kindFlags: ["Any"],
                  },
                  dynamicAmount: "selected-cost",
                  optional: 1,
                  minCount: 0,
                },
              ],
            },
            {
              label: "discard",
              minHandCount: 1,
              operations: [
                {
                  kind: "discard-cards",
                  amount: 1,
                  fromZones: ["Hand"],
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["IncludeGold"],
                    lineage: "none",
                    kindFlags: ["Any"],
                    zones: ["Hand"],
                  },
                },
                {
                  kind: "move-card",
                  amount: 1,
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["IncludeGold"],
                    lineage: "none",
                    kindFlags: ["Any"],
                  },
                  dynamicAmount: "selected-cost",
                  optional: 1,
                  minCount: 0,
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
    },
  ],
  source: {
    recordId: 9283,
    torSlug: "min",
    catalogueName: "min",
  },
} satisfies IMyloCardEntry;
