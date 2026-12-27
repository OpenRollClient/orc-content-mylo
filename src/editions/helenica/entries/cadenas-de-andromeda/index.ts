import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Cadenas de Andromeda",
    es: "Cadenas de Andromeda",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega Cadenas de Andrómeda para destruir un Aliado oponente.",
  flavorText:
    "Dulce dama encadenada a un sacrificio, has de pagar los pecados de aquellos que desprecian la vida.",
  rules: {
    flags: ["Flash"],
  },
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
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1644,
    torSlug: "cadenas-de-andromeda",
    catalogueName: "cadenas de andromeda",
  },
} satisfies IMyloCardEntry;
