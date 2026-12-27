import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Eolo",
    es: "Eolo",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 6,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Eolo entra en juego, destruye todas las cartas en juego a excepción de Eolo.",
  flavorText:
    "Libre eres señor del viento, voy contigo, como un errante, como un suspiro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["ExcludeSelf", "IncludeGold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1515,
    torSlug: "eolo",
    catalogueName: "eolo",
  },
} satisfies IMyloCardEntry;
