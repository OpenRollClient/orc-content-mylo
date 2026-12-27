import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Visir",
    es: "Visir",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Visir entra en juego, puedes barajar uno de tus Aliados de raza Faraón para robar 2 cartas.",
  flavorText:
    "Algunos hombres nacen con el poder, otros debemos llegar a él, luchar por él.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "pharaoh",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1915,
    torSlug: "visir",
    catalogueName: "visir",
  },
} satisfies IMyloCardEntry;
