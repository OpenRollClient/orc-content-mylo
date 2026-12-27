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
  force: 1,
  printedKeywords: ["Errante"],
  abilityFamilies: ["uniqueness", "resource-cost", "destroy"],
  abilityNotes: [
    "Limit the controller to one Oberon in play.",
    "During your vigil, once per turn optionally pay an opposing Ally's Gold cost to destroy it.",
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
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "pay-target-cost",
          amount: 0,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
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
