import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "355",
  name: {
    en: "Necropolis Popular",
    es: "Necropolis Popular",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes desterrar 3 cartas de Aliado en tu Cementerio para poner una carta de Aliado de tu Cementerio en tu Mano.",
  flavorText:
    "¿qué los ricos sólo van a la Tierra Sagrada? ¡Basura!Osiris escucha a todos y a todos recibe por igual. Si algo bueno han traido los griegos es el sentido de heroísmo, somos señores de nuestra existencia.",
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
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 50,
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 3,
          zones: ["Graveyard"],
          kindFlags: ["Ally"],
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9342,
    torSlug: "necropolis_popular",
    catalogueName: "necropolis popular",
  },
} satisfies IMyloCardEntry;
