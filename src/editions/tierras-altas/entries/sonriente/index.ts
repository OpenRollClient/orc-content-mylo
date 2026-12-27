import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "247",
  name: {
    en: "Sonriente",
    es: "Sonriente",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sonriente entra en juego, puedes robar 4 cartas. Mientras Sonriente esté en juego, en cada Fase de Agrupación debes descartar 1 carta o botar 3.",
  flavorText:
    "Cuidado con el hombre que ríe en las noches, su poder podría transformarte en una sombra, y su risa enloquecerte sin remedio.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
    {
      trigger: "each-regroup",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "discard",
              minHandCount: 1,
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
                },
              ],
            },
            {
              label: "mill",
              operations: [
                {
                  kind: "mill-self",
                  amount: 3,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9104,
    torSlug: "sonriente",
    catalogueName: "sonriente",
  },
} satisfies IMyloCardEntry;
