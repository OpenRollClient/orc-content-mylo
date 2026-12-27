import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Wyvern",
    es: "Wyvern",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["banish"],
  abilityNotes: ["Banish the card that destroys Wyvern."],
  abilityTextEs: "La carta que destruya a Wyvern debe ser desterrada.",
  flavorText:
    "Venenoso y violento, el desafío perfecto para cualquier guerrero; el fin perfecto para los incautos.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          binding: "event-card",
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["AllPlay", "Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1372,
    torSlug: "wyvern",
    catalogueName: "wyvern",
    unityArtworkId: 496,
  },
} satisfies IMyloCardEntry;
