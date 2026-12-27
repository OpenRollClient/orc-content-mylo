import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Criaturas del Caos",
    es: "Criaturas del Caos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, tu oponente puede pagar el coste de Criaturas del Caos y ponerlo en su Línea de Defensa. Se considera uno de sus Aliados hasta salir del juego.",
  flavorText:
    "¿Quién domina a estos seres imposibles? ¿Quién aprovecha su poder?.",
  behavior: [
    {
      trigger: "vigil-start",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 1,
          punisherCost: {
            kind: "gold",
            amount: 2,
          },
          acceptOperations: [
            {
              kind: "steal-control",
              amount: 1,
              forOpponent: 1,
              duration: "permanent",
              target: {
                side: "own",
                area: "all",
                flags: ["SelfOnly"],
                lineage: "none",
                kindFlags: ["Ally"],
              },
              toZone: "defense",
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8819,
    torSlug: "criaturas_del_caos",
    catalogueName: "criaturas del caos",
  },
} satisfies IMyloCardEntry;
