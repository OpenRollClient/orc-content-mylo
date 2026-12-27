import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Panya",
    es: "Panya",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes descartar dos cartas para que tu oponente descarte una.",
  flavorText:
    "¿Soy un ratón? Pues nadie más conoce los caminos del imperio como yo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 2,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1858,
    torSlug: "panya",
    catalogueName: "panya",
  },
} satisfies IMyloCardEntry;
