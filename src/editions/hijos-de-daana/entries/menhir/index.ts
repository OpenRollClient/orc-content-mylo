import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "214",
  name: {
    en: "Menhir",
    es: "Menhir",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Menhir esté en juego, si todos tus Aliados en juego son de raza Defensor, en la Fase Final puedes robar una carta extra.",
  flavorText:
    "Por Belenos, hemos de ser mejores hombres, nuestras almas te dedicamos buen dios.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
      condition: {
        kind: "all-allies-match",
        side: "own",
        lineage: "defender",
      },
    },
  ],
  source: {
    recordId: 9071,
    torSlug: "menhir",
    catalogueName: "menhir",
  },
} satisfies IMyloCardEntry;
