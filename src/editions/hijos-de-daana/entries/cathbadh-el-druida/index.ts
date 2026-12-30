import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Cathbadh el Druida",
    es: "Cathbadh el Druida",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force", "discard", "resource-cost"],
  abilityNotes: [
    "Blocks only. Once per turn spend one Gold or discard a card to modify another Ally by one.",
  ],
  abilityTextEs:
    "En Guerra de Talismanes puedes pagar 4 de Oro para que el Aliado oponente de mayor fuerza pierda 2 a la fuerza.",
  flavorText:
    "Consejero y sabio irlandés, su misión fue auxiliar a los grandes héroes cuando éstos buscaron refugio.",
  rules: { flags: ["BlockOnly"] },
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
              cost: { kind: "gold", amount: 1 },
              operations: [
                {
                  kind: "choose-mode",
                  amount: 1,
                  modes: [
                    {
                      label: "boost",
                      operations: [
                        {
                          kind: "modify-turn-force",
                          amount: 1,
                          duration: "turn",
                          select: 1,
                          target: {
                            side: "any",
                            area: "single",
                            lineage: "none",
                            flags: ["ExcludeSelf"],
                            kindFlags: ["Ally"],
                          },
                        },
                      ],
                    },
                    {
                      label: "reduce-force",
                      operations: [
                        {
                          kind: "modify-turn-force",
                          amount: -1,
                          duration: "turn",
                          select: 1,
                          target: {
                            side: "any",
                            area: "single",
                            lineage: "none",
                            flags: ["ExcludeSelf"],
                            kindFlags: ["Ally"],
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              label: "discard",
              minHandCount: 1,
              operations: [
                { kind: "discard-cards", amount: 1 },
                {
                  kind: "choose-mode",
                  amount: 1,
                  modes: [
                    {
                      label: "boost",
                      operations: [
                        {
                          kind: "modify-turn-force",
                          amount: 1,
                          duration: "turn",
                          select: 1,
                          target: {
                            side: "any",
                            area: "single",
                            lineage: "none",
                            flags: ["ExcludeSelf"],
                            kindFlags: ["Ally"],
                          },
                        },
                      ],
                    },
                    {
                      label: "reduce-force",
                      operations: [
                        {
                          kind: "modify-turn-force",
                          amount: -1,
                          duration: "turn",
                          select: 1,
                          target: {
                            side: "any",
                            area: "single",
                            lineage: "none",
                            flags: ["ExcludeSelf"],
                            kindFlags: ["Ally"],
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9031,
    torSlug: "cathbadh_el_druida",
    catalogueName: "cathbadh el druida",
  },
} satisfies IMyloCardEntry;
