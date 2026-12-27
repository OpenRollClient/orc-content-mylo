import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "324",
  name: {
    en: "Ghillie Dhu",
    es: "Ghillie Dhu",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ghillie Dhu entra en juego, puedes buscar un aliado en tu cementerio y barajarlo en tu mazo castillo.",
  flavorText: "El alma del fuego protege a la naturaleza de la juventud.",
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
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9181,
    torSlug: "ghillie_dhu",
    catalogueName: "ghillie dhu",
  },
} satisfies IMyloCardEntry;
