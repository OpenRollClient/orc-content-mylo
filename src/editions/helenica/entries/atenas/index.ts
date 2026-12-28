import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Atenas",
    es: "Atenas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "look-or-reveal", "resource-cost"],
  abilityNotes: [
    "Toolkit 2026 16/32. On entry, you may take a Gold or Totem from your Castle. Show only the card you take.",
    "Once during your Vigil, pay two Gold to take any Castle card privately.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 de oro para buscar una carta en tu Mazo Castillo y ponerla en tu mano.",
  flavorText:
    "La ciudad de la iluminación, cuna del pensamiento de occidente, madre de nuestra civilización.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold", "Totem"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          revealSelection: 1,
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1582,
    torSlug: "atenas",
    catalogueName: "atenas",
  },
} satisfies IMyloCardEntry;
