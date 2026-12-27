import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "332",
  name: {
    en: "Hombre Azul",
    es: "Hombre Azul",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Hombre Azul entre en juego, debes barajar una de tus cartas Oro.",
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
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          fromZones: ["GoldPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9189,
    torSlug: "hombre_azul",
    catalogueName: "hombre azul",
  },
} satisfies IMyloCardEntry;
