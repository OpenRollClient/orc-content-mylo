import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Pooka",
    es: "Pooka",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find up to 3 Faeries in your graveyard and shuffle them into your Castle.",
  ],
  abilityTextEs:
    "Cuando Pooka entra en juego, puedes buscar hasta 3 Faeries en tu cementerio y barajarlos en tu mazo castillo.",
  flavorText:
    "Si le concedes un favor, ella te concederá cien años de servicio, algo sumamente recomendable.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "faerie",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 3,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1382,
    torSlug: "pooka",
    catalogueName: "pooka",
    unityArtworkId: 506,
  },
} satisfies IMyloCardEntry;
