import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Lago de la Vida",
    es: "Lago de la Vida",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "resource-cost", "choose-mode-or-name", "mill"],
  abilityNotes: [
    "Leyendas PB 4.0. Once per turn, spend two Gold or mill three to destroy a Weapon or Totem on either side.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 Oros para que un Arma o Tótem en juego pierda su Habilidad hasta la Fase Final.",
  flavorText:
    "Todo florece en este mundo, la fuerza vital viene de este hermoso lago, fundado en el centro del universo.",
  behavior: [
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
              cost: { kind: "gold", amount: 2 },
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "any",
                    area: "single",
                    lineage: "none",
                    flags: ["AnyNonGold"],
                    zones: ["Support", "Attached"],
                    kindFlags: ["Weapon", "Totem"],
                  },
                },
              ],
            },
            {
              label: "mill-self",
              cost: { kind: "mill-self", amount: 3 },
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "any",
                    area: "single",
                    lineage: "none",
                    flags: ["AnyNonGold"],
                    zones: ["Support", "Attached"],
                    kindFlags: ["Weapon", "Totem"],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1894,
    torSlug: "lago-de-la-vida",
    catalogueName: "lago de la vida",
  },
} satisfies IMyloCardEntry;
