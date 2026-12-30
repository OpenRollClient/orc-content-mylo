import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Gran Guardian",
    es: "Gran Guardian",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue una carta que haga que uno de tus Aliados salga del juego, juega Gran Guardián para anular esa carta. Busca en el Mazo Castillo oponente todas las copias de esa carta y ponlas en el Cementerio.",
  flavorText:
    "Nadie te tocará Gran Ra, no mientras siga de pie, frente al gran puente. Ni los dioses pueden pasarme por encima.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: "castle",
          toZone: "graveyard",
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            equalPendingName: 1,
          },
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseLeavesPlay: 1,
    },
  ],
  source: {
    recordId: 1799,
    torSlug: "gran-guardian",
    catalogueName: "gran guardian",
  },
} satisfies IMyloCardEntry;
