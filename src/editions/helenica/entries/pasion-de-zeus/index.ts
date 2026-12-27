import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Pasion de Zeus",
    es: "Pasion de Zeus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Baraja 2 cartas de tu Cementerio en tu Mazo Castillo. Si tienes en juego a El Gran Zeus, puedes barajar 4 cartas.",
  flavorText:
    "Desde lo profundo emerge la llama que busca un camino. A la distancia se percibe el destello que asciende hasta los cielos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 2,
          maxCount: 2,
          condition: {
            kind: "controls-named-card",
            count: 1,
            side: "own",
            cardNameKey: "el-gran-zeus",
            negated: 1,
          },
        },
        {
          kind: "move-card",
          amount: 4,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 2,
          maxCount: 4,
          condition: {
            kind: "controls-named-card",
            count: 1,
            side: "own",
            cardNameKey: "el-gran-zeus",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1627,
    torSlug: "pasion-de-zeus",
    catalogueName: "pasion de zeus",
  },
} satisfies IMyloCardEntry;
