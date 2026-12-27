import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Pan",
    es: "Pan",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Pan entra en juego, puedes buscar un oro en tu Cementerio y ponerlo en tu mano.",
  flavorText:
    "Que la música llene tus venas hijo de la tierra, que la vida inunde tus pensamientos, hijo de los cielos.",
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
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1682,
    torSlug: "pan",
    catalogueName: "pan",
  },
} satisfies IMyloCardEntry;
