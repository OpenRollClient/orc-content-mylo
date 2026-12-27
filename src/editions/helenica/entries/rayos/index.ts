import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Rayos",
    es: "Rayos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye todas las cartas en juego.",
  flavorText:
    "Se iluminan los cielos y caen los demonios, el poder del infinito se manifiesta con violencia y con precisión.",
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
            flags: ["IncludeGold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1555,
    torSlug: "rayos",
    catalogueName: "rayos",
  },
} satisfies IMyloCardEntry;
