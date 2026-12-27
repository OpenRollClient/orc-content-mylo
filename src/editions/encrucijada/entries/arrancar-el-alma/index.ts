import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "311",
  name: {
    en: "Arrancar el Alma",
    es: "Arrancar el Alma",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela la habilidad de una carta en juego que no sea Oro hasta la Fase Final a menos que tu oponente bote 3 cartas.",
  flavorText:
    "Puedo hacer con tu alma lo que yo quiera. Separarla de tu miserable cuerpo es lo primero, pero has de temblar cuando pienses qué le pasará en mi reino. Cuando sea acariciada por los demonios del inframundo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
          cardFlags: [],
        },
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "mill-self",
            amount: 3,
          },
          acceptOperations: [],
          fallbackOperations: [
            {
              kind: "suppress-abilities",
              amount: 0,
              target: {
                side: "any",
                area: "single",
                lineage: "none",
                flags: ["AnyNonGold"],
                kindFlags: ["AnyNonGold"],
              },
              duration: "turn",
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 9298,
    torSlug: "arrancar_el_alma",
    catalogueName: "arrancar el alma",
  },
} satisfies IMyloCardEntry;
