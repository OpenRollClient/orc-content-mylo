import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Raza de Pigmeos",
    es: "Raza de Pigmeos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Raza de Pigmeos para anular un Tótem que esté entrando en juego.",
  flavorText: "Malditos y condenados a una guerra eterna contra las cigüeñas.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      triggerFilter: {
        kindFlags: ["Totem"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 1628,
    torSlug: "raza-de-pigmeos",
    catalogueName: "raza de pigmeos",
  },
} satisfies IMyloCardEntry;
