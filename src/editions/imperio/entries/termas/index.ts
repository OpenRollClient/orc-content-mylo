import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Termas",
    es: "Termas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Termas en juego, en respuesta a que una de tus cartas Oro sea destruida, puedes buscar 2 Oros en tu Cementerio y ponerlos en tu mano.",
  flavorText:
    "La tierra nos da su fortuna, cura nuestros cuerpos y nuestras mentes.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 2,
          optional: 1,
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Gold"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8837,
    torSlug: "termas",
    catalogueName: "termas",
  },
} satisfies IMyloCardEntry;
