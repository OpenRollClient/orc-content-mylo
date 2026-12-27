import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Murallas de Adriano",
    es: "Murallas de Adriano",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Murallas de Adriano en juego, en tu Fase de Vigilia puedes nombrar una Raza de Aliado que tengas en juego. Durante el turno todos tus Aliados serán de esa Raza.",
  flavorText:
    "En britania separan las tierras de los hombres, de aquellas que son habitadas por las bestias.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-lineage",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-own-allies-in-play",
        count: 1,
      },
    },
  ],
  source: {
    recordId: 8838,
    torSlug: "murallas_de_adriano",
    catalogueName: "murallas de adriano",
  },
} satisfies IMyloCardEntry;
