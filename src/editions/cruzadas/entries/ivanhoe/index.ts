import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Ivanhoe",
    es: "Ivanhoe",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que bloquee a Ivanhoe es destruido al final del turno.",
  flavorText:
    "El sajón sueña con volver a sus tierras y ver los azules ojos de su amada, aunque sabe que carga con el peso del destierro.",
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          timing: "turn-end",
          binding: "event-card",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8751,
    torSlug: "ivanhoe",
    catalogueName: "ivanhoe",
  },
} satisfies IMyloCardEntry;
