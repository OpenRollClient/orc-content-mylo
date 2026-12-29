import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Tea",
    es: "Tea",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "modify-force"],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 de oro para que un Aliado oponente tenga fuerza 0 hasta el final del turno y no pueda recibir modificadores de fuerza.",
  flavorText:
    "La madre de las musas despierta los sueños de los pobres mortales y el deseo de los grandes dioses.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "pay-2-gold",
              cost: { kind: "gold", amount: 2 },
              operations: [],
            },
            {
              label: "banish-graveyard-ally",
              operations: [
                {
                  kind: "banish",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    zones: ["Graveyard"],
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: "set-force",
          amount: 0,
          lockForce: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1552,
    torSlug: "tea",
    catalogueName: "tea",
  },
} satisfies IMyloCardEntry;
