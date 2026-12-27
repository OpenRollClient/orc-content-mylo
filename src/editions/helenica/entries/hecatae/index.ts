import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Hecatae",
    es: "Hecatae",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Hecatae entra en juego, muestra tu mano al oponente.",
  flavorText:
    "La luna siembra plata en la tierra, mientras la diosa teje los hilos de la vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
      ],
    },
  ],
  source: {
    recordId: 1590,
    torSlug: "hecatae",
    catalogueName: "hecatae",
  },
} satisfies IMyloCardEntry;
