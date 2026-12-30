import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "222",
  name: {
    en: "Escarabeo",
    es: "Escarabeo",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "resource-cost"],
  abilityNotes: [
    "Ra #111. Pay this Gold and banish one friendly Graveyard card to banish one opposing Graveyard card.",
  ],
  flavorText:
    "Signo de sabiduría y renacimiento. Acompaña a los sabios y a aquellos que saben dónde encontrar la verdadera magia.",
  goldValue: 1,
  rules: { flags: ["ActiveGold"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          asCost: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
        {
          kind: "banish",
          amount: 1,
          select: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
      activationCosts: [{ kind: "pay-self-gold", amount: 1 }],
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1970,
    torSlug: "escarabeo",
    catalogueName: "escarabeo",
  },
} satisfies IMyloCardEntry;
