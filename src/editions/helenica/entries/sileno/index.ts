import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Sileno",
    es: "Sileno",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 de oro para barajar una carta de tu Cementerio con tu Mazo Castillo.",
  flavorText:
    "El antiguo educador de Dionisio, es un sabio disfrazado de tonto.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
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
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1681,
    torSlug: "sileno",
    catalogueName: "sileno",
  },
} satisfies IMyloCardEntry;
