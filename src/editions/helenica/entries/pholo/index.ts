import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Pholo",
    es: "Pholo",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Pholo para bajar un Aliado reduciendo su coste en 1.",
  flavorText:
    "El noble centauro morirá injustamente, su destino fue escrito en las estrellas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
          fromZones: ["Hand"],
          toZone: "defense",
          placement: "discounted-play",
          playCostDelta: -1,
        },
      ],
      activationCosts: [
        {
          kind: "destroy-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1695,
    torSlug: "pholo",
    catalogueName: "pholo",
  },
} satisfies IMyloCardEntry;
