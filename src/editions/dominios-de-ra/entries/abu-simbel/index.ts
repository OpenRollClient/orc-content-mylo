import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Abu Simbel",
    es: "Abu Simbel",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw", "protection", "resource-cost"],
  abilityNotes: [
    "Toolkit 2026 28/32. On entry, you may shuffle a graveyard card into your Castle and then draw one.",
    "Destroy this Totem to protect one of your Allies or Totems against destruction or shuffling by an opposing ability.",
  ],
  abilityTextEs:
    "Mientras Abú Simbel esté en tu Línea de Apoyo, los Aliados en juego no pueden ser destruidos o barajados por Habilidades de Aliados oponentes.",
  flavorText:
    "El amor de un hombre puede transformarse en muchas cosas: locura, felicidad, dolor, pero algunas veces, ese amor se transforma en un legado imperecedero, alimentando un amor mucho más grande, el de la humanidad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        { kind: "draw", amount: 1, dynamicAmount: "selected-count" },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      responseFrom: "support",
      responseTriggers: ["destruction", "shuffle"],
      responseByOpponent: 1,
      responseAbilityOnly: 1,
      triggerFilter: { side: "own", kindFlags: ["Ally", "Totem"] },
      activationCosts: [{ kind: "destroy-self", amount: 1 }],
      operations: [{ kind: "prevent-effect", amount: 0, preventKind: "departure" }],
    },
  ],
  source: {
    recordId: 1816,
    torSlug: "abu-simbel",
    catalogueName: "abu simbel",
  },
} satisfies IMyloCardEntry;
