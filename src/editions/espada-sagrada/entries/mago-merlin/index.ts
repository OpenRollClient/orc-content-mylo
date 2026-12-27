import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Merlin the Wizard",
    es: "Mago Merlín",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "search", "move-or-reorder"],
  abilityNotes: [
    "In the Talisman war while Merlin is in play, optionally pay 3 Gold to find a Talisman in your Castle or graveyard and put it in hand.",
  ],
  abilityTextEs:
    "Mientras Mago Merlín esté en juego: en guerra de Talismanes, puedes pagar 3 de oro para buscar un Talismán en tu mazo castillo o cementerio y ponerlo en tu mano.",
  flavorText:
    "Parte hombre, parte demonio; parte sueño, parte leyenda. El más poderoso de los seres del reino tiene sólo un sueño, librar al hombre del yugo de los viejos dioses, para crear de rectitud y de luz.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      usesPerTurn: 50,
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1306,
    torSlug: "mago-merlin",
    catalogueName: "mago merlin",
    unityArtworkId: 430,
  },
} satisfies IMyloCardEntry;
