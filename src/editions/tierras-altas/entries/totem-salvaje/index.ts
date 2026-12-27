import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "314",
  name: {
    en: "Totem Salvaje",
    es: "Totem Salvaje",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a jugar un Aliado, puedes pagar 2 de Oro para que pueda atacar el turno en que entra en juego.",
  flavorText:
    "Sin control, sin orden, pero con la ferocidad de quien no se aferra a la vida.",
  behavior: [
    {
      trigger: "own-play",
      goldCost: 2,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
          binding: "event-card",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      optional: 1,
      triggerFilter: {
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 9171,
    torSlug: "totem_salvaje",
    catalogueName: "totem salvaje",
  },
} satisfies IMyloCardEntry;
