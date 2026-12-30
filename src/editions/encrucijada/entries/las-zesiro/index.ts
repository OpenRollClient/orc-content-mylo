import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "332",
  name: {
    en: "Las Zesiro",
    es: "Las Zesiro",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "search"],
  abilityNotes: [
    "Ra #317. Choose Castle or Graveyard for an optional matching copy. Banish this Ally to cancel an attack.",
  ],
  abilityTextEs:
    "Cuando entra en juego, buscar una copia de Las Sesiro en tu Mazo Castillo y ponerla en tu Mano. En respuesta a un ataque oponente, puedes desterrar a Las Zesiro para cancelarlo.",
  flavorText:
    "Las gemelas han de mostrarte lo más dulce de este mundo, pero si traicionas su confianza, morirás como un esbirro de la sombra.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "own-castle",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["MatchSelfName"],
                    zones: ["Castle"],
                    kindFlags: ["Ally"],
                  },
                  fromZones: ["Castle"],
                  toZone: "hand",
                  minCount: 0,
                  maxCount: 1,
                  optional: 1,
                },
              ],
            },
            {
              label: "own-graveyard",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["MatchSelfName"],
                    zones: ["Graveyard"],
                    kindFlags: ["Ally"],
                  },
                  fromZones: ["Graveyard"],
                  toZone: "hand",
                  minCount: 0,
                  maxCount: 1,
                  optional: 1,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9319,
    torSlug: "las_zesiro",
    catalogueName: "las zesiro",
  },
} satisfies IMyloCardEntry;
