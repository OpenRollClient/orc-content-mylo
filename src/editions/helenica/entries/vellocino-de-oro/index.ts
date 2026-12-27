import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Vellocino de Oro",
    es: "Vellocino de Oro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a bajar un Aliado, juega a Vellocino de Oro para que pueda atacar en el turno que entra en juego. Al final del turno, roba 1 carta extra.",
  flavorText:
    "Su búsqueda llevará a los jóvenes Argonautas a correr inmensoso peligros.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
          binding: "pending-card",
        },
        {
          kind: "draw",
          amount: 1,
          timing: "turn-end",
          fromZones: "castle",
        },
      ],
      responseTriggers: ["ally-played"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1564,
    torSlug: "vellocino-de-oro",
    catalogueName: "vellocino de oro",
  },
} satisfies IMyloCardEntry;
