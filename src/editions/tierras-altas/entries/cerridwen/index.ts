import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "241",
  name: {
    en: "Cerridwen",
    es: "Cerridwen",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para descartar 1 carta de tu oponente al azar.",
  flavorText:
    "La madre de los barbos y los magos, señora de vivos y muertos; ella posee las respuestas a todas tus preguntas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          random: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9098,
    torSlug: "cerridwen",
    catalogueName: "cerridwen",
  },
} satisfies IMyloCardEntry;
