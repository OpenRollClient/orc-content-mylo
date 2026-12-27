import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Totem of the Last Song",
    es: "Tótem de la Última Canción",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "search", "move-or-reorder"],
  abilityNotes: [
    "In your vigil, once per turn optionally pay 2 Gold to find a Totem in your Castle and put it in hand.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y una vez por turno, puedes pagar 2 de oro para buscar un Tótem en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Aquí descansara el rey, hasta que sea necesario una nueva era de justicia y libertad; será velado por el mejor bardo, por la eternidad.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Totem"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1340,
    torSlug: "totem-de-la-ultima-cancion",
    catalogueName: "totem de la ultima cancion",
    unityArtworkId: 463,
  },
} satisfies IMyloCardEntry;
