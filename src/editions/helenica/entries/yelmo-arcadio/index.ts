import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "208",
  name: {
    en: "Yelmo Arcadio",
    es: "Yelmo Arcadio",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes desterrar a Yelmo Arcadio para anular un Tótem oponente que esté entrando en juego.",
  flavorText:
    "Los arcadios confían en sus metales, hechos con nobleza y dedicación.",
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
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Attached"],
          kindFlags: ["Weapon"],
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Totem"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 1720,
    torSlug: "yelmo-arcadio",
    catalogueName: "yelmo arcadio",
  },
} satisfies IMyloCardEntry;
