import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "352",
  name: {
    en: "Colmillos de Plata",
    es: "Colmillos de Plata",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mira las primeras 3 cartas del mazo castillo oponente, elige una de ellas y enviala al Cementerio. Tu oponente debe barajar su mazo Castillo-",
  flavorText:
    "El poder de los colmillos garantiza la capacidad de volar y ver el futuro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 3,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
          },
          minCount: 1,
          maxCount: 1,
          matchZone: "graveyard",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 9209,
    torSlug: "colmillos_de_plata",
    catalogueName: "colmillos de plata",
  },
} satisfies IMyloCardEntry;
