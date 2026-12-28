import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Oberon",
    es: "Oberón",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: ["Errante"],
  abilityFamilies: [
    "uniqueness",
    "move-or-reorder",
    "choose-mode-or-name",
    "resource-cost",
    "destroy",
    "draw",
    "discard",
  ],
  abilityNotes: [
    "CRPB26-031-144. A player may control only one Oberon at a time.",
    "On entry, you may shuffle a non-Gold permanent into its owner's Castle.",
    "Once per turn, spend one Gold or destroy an Ally you control. Draw two cards and discard one.",
  ],
  abilityTextEs:
    "Solo puedes tener un Oberon en juego. En tu fase de vigilia y una vez por turno, puedes pagar el coste de un Aliado oponente y destruirlo.",
  flavorText:
    "Lejos, en el sur, un rey ve como muere su reino…Oberon, rey de encantos, canciones y leyendas, tan sólo quiere volver a su trono de cristal… lejos de dragones y humanos, lejos de violencia y destrucción.",
  rules: {
    flags: ["Errante"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            zones: ["InPlay"],
          },
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "gold",
              cost: {
                kind: "gold",
                amount: 1,
              },
              operations: [
                {
                  kind: "draw",
                  amount: 2,
                  fromZones: ["Castle"],
                },
                {
                  kind: "discard-cards",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    zones: ["Hand"],
                    kindFlags: ["Any"],
                  },
                },
              ],
            },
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
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Ally"],
                  },
                },
                {
                  kind: "draw",
                  amount: 2,
                  fromZones: ["Castle"],
                  requireDestroyed: 1,
                },
                {
                  kind: "discard-cards",
                  amount: 1,
                  requireDestroyed: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    zones: ["Hand"],
                    kindFlags: ["Any"],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1304,
    torSlug: "oberon",
    catalogueName: "oberon",
    unityArtworkId: 428,
  },
} satisfies IMyloCardEntry;
