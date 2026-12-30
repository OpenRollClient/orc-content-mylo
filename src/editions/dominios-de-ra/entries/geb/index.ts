import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Geb",
    es: "Geb",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "choose-mode-or-name", "look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Name a non-Gold from the public catalogue, then reveal and shuffle matching copies after Castle damage.",
  ],
  abilityTextEs:
    "Geb puede atacar cuando entra en juego. Cada vez que haga daño al Mazo Castillo oponente, puedes nombrar una carta que no sea Oro, tu oponente debe mostrar su Mano y barajar todas las copias que tenga en su Mazo Castillo.",
  flavorText:
    "En mis manos están todas las respuestas, todas las preguntas y, claro, todas las vidas; incluso la tuya, glorioso Ken.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
          publicNamePool: [],
        },
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenName"],
            zones: ["Hand"],
            kindFlags: ["AnyNonGold"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1759,
    torSlug: "geb",
    catalogueName: "geb",
  },
} satisfies IMyloCardEntry;
