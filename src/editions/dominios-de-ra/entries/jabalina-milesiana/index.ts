import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "212",
  name: {
    en: "Jabalina Milesiana",
    es: "Jabalina Milesiana",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destierra Jabalina Milesiana para que tu oponente bote tantas cartas como Armas haya en juego.",
  flavorText:
    "Vuela por los aires, arma, clava el corazón del mal, que sangre sobre la tierra y nos dé vida.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "own-zone-card-count",
          dynamicZones: ["Support", "Attached"],
          dynamicKindFlags: ["Weapon"],
        },
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "opposing-zone-card-count",
          dynamicZones: ["Support", "Attached"],
          dynamicKindFlags: ["Weapon"],
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1960,
    torSlug: "jabalina-milesiana",
    catalogueName: "jabalina milesiana",
  },
} satisfies IMyloCardEntry;
