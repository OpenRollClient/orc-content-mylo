import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Sombras Areneras",
    es: "Sombras Areneras",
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
    "Baraja uno de tus Aliados de raza Eterno para barajar 2 Aliados oponentes en su Mazo Castillo. Tu oponente puede anular esta Habilidad pagando 3 Oros.",
  flavorText:
    "Siento como mi alma entra en el desierto, miles de tentáculos oscuros se llevan mi humanidad. Sí, soy lo que no tiene nombre...algo más antiguo que los dioses.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "gold",
            amount: 3,
          },
          acceptOperations: [],
          fallbackOperations: [
            {
              kind: "move-card",
              amount: 2,
              target: {
                side: "opposing",
                area: "single",
                lineage: "none",
                flags: [],
              },
              fromZones: ["InPlay"],
              toZone: "castle",
              placement: "castle-shuffle",
              minCount: 2,
              maxCount: 2,
            },
          ],
        },
      ],
      activationCosts: [
        {
          kind: "shuffle-own-into-castle",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "eternal",
        },
      ],
    },
  ],
  source: {
    recordId: 1868,
    torSlug: "sombras-areneras",
    catalogueName: "sombras areneras",
  },
} satisfies IMyloCardEntry;
