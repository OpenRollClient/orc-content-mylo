import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Snofru",
    es: "Snofru",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Snofru entra en juego, puedes barajar hasta 3 Aliados de tu Cementerio en tu Mazo Castillo.",
  flavorText:
    "El viajero, poeta y constructor sólo tenía la mitad de sangre real necesaria para regir Egipto. Sin embargo, el fuego de su alma destruyó cualquier duda.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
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
    },
  ],
  source: {
    recordId: 1770,
    torSlug: "snofru",
    catalogueName: "snofru",
  },
} satisfies IMyloCardEntry;
