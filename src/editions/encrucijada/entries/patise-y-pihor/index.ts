import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "338",
  name: {
    en: "Patise y Pihor",
    es: "Patise y Pihor",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, puedes destruir Patise Y Pihor para destruir un Aliado oponente.",
  flavorText:
    "Los héroes de Nubia fueron adorados como dioses, el valor es mejor que cualquier poder sobrenatural, eso no será negado ni por las hojas romanas.",
  behavior: [
    {
      trigger: "response-play",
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
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 9325,
    torSlug: "patise_y_pihor",
    catalogueName: "patise y pihor",
  },
} satisfies IMyloCardEntry;
