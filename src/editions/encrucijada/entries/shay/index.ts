import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "257",
  name: {
    en: "Shay",
    es: "Shay",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes mirar las 3 cartas inferiores de tu Mazo Castillo y devolverlas en el orden que quieras. Sólo puedes robar de la parte inferior de tu Mazo Castillo.",
  flavorText:
    "Todo lo conozco, no es fácil hermano, no es algo simple ser el dador de destinos; si llego a pestañar, miles morirán. ¿Quieres ese peso en tu vida? ¿Quieres ser el brazo protector de los dioses?.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 2,
      alsoDuringCombat: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "order-bottom-three",
              oncePerTurn: 1,
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 3,
                  fromZones: ["Castle"],
                  placement: "castle-bottom",
                },
              ],
            },
            {
              label: "draw-and-banish",
              oncePerTurn: 1,
              condition: { kind: "during-vigil" },
              operations: [
                {
                  kind: "choose-mode",
                  amount: 1,
                  modes: [
                    { label: "pay-2-gold", cost: { kind: "gold", amount: 2 }, operations: [] },
                    {
                      label: "destroy-other-ally",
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
                      ],
                    },
                  ],
                },
                { kind: "draw", amount: 1 },
                {
                  kind: "banish",
                  amount: 1,
                  select: 1,
                  maxCount: 1,
                  target: {
                    side: "any",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    zones: ["Graveyard"],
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
  rules: {
    auras: [
      {
        side: "own",
        drawBottom: 1,
      },
    ],
  },
  source: {
    recordId: 9244,
    torSlug: "shay",
    catalogueName: "shay",
  },
} satisfies IMyloCardEntry;
