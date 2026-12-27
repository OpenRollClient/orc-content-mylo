import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "129",
  name: {
    en: "Brownie",
    es: "Brownie",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["discard", "draw"],
  abilityNotes: [
    "Discard 2 random cards from the opponent's hand.",
    "The opponent draws 1.",
  ],
  abilityTextEs: "Descarta 2 de tu oponente al azar. Tu oponente roba 1 carta.",
  flavorText:
    "Si encuentras uno en problema, libéralo y tendrás siglos de buenaventura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          random: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1405,
    torSlug: "brownie",
    catalogueName: "brownie",
    unityArtworkId: 529,
  },
} satisfies IMyloCardEntry;
