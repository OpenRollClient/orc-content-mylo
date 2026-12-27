import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Guardian de Apophis",
    es: "Guardian de Apophis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 10,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Baraja 12 cartas de tu Cementerio en tu Mazo Castillo.",
  flavorText:
    "Levanta vuelo oscuro Ka. Devora lo que queda de tus hermanos mortales, no tengas piedad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 12,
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
          minCount: 12,
          maxCount: 12,
        },
      ],
    },
  ],
  source: {
    recordId: 1881,
    torSlug: "guardian-de-apophis",
    catalogueName: "guardian de apophis",
  },
} satisfies IMyloCardEntry;
