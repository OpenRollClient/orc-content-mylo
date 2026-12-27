import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "207",
  name: {
    en: "Lanza Espartana",
    es: "Lanza Espartana",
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
    "Puedes desterrar Lanza Espartana, para anular un Aliado oponente que esté entrando en juego.",
  flavorText:
    "Atraviesa el aire lanza mía, libera de enemigos mi solitario camino.",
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
        kindFlags: ["Ally"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 1719,
    torSlug: "lanza-espartana",
    catalogueName: "lanza espartana",
  },
} satisfies IMyloCardEntry;
