import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "145",
  name: {
    en: "Colosos de Menmon",
    es: "Colosos de Menmon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Colosos de Menmon esté en juego, en respuesta a finalizar un turno, puedes descartar 2 cartas para agrupar tus Oros.",
  flavorText:
    "Si mi alma es poderosa, cómo es posible que mi recuerdo sea pequeño. ¡Nada es más alto que el faraón!",
  behavior: [
    {
      trigger: "each-end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Paid"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "min-zone-count",
        zones: ["Hand"],
        count: 2,
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1893,
    torSlug: "colosos-de-menmon",
    catalogueName: "colosos de menmon",
  },
} satisfies IMyloCardEntry;
