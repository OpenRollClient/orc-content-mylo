import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Emerald Drake",
    es: "Draco Esmeralda",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find a Faerie in your Castle and move it to hand.",
  ],
  abilityTextEs:
    "Cuando Draco Esmeralda entra en juego, puedes buscar un Faerie en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Su especie es extraña y retraída, se ocultan en las cavernas más profundas, nadie sabe realmente cual es la naturaleza de su secreto.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "faerie",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1373,
    torSlug: "draco-esmeralda",
    catalogueName: "draco esmeralda",
    unityArtworkId: 497,
  },
} satisfies IMyloCardEntry;
