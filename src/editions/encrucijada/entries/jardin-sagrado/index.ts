import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "317",
  name: {
    en: "Jardin Sagrado",
    es: "Jardin Sagrado",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En vez de robar una carta, puedes desterrar 4 cartas de tu Cementerio para tomar una carta de tu Cementerio y ponerla en tu Mano.",
  flavorText:
    "Los templos del antiguo Egipto tenían hermosos jardínes, donde podías encontrar las más hermosas especies botánicas.",
  behavior: [
    {
      trigger: "instead-of-draw",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 4,
          select: 1,
          fromZones: "graveyard",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Graveyard"],
          },
          minCount: 4,
          maxCount: 4,
          exactCount: 1,
          asCost: 1,
        },
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          fromZones: "graveyard",
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Graveyard"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "min-zone-count",
        side: "own",
        zones: ["Graveyard"],
        count: 5,
      },
    },
  ],
  source: {
    recordId: 9304,
    torSlug: "jardin_sagrado",
    catalogueName: "jardin sagrado",
  },
} satisfies IMyloCardEntry;
