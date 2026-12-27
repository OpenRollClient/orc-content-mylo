import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "294",
  name: {
    en: "Carroñeros",
    es: "Carroñeros",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que sea bloqueado por Carroñeros debe ser desterrado en la Fase Final.",
  flavorText:
    "Después de atacar el sur, el mar de maldad volvió sus ojos a la Irlanda, ahí se enfrentaría a un ejército de hombres y dioses.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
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
    recordId: 9151,
    torSlug: "carroneros",
    catalogueName: "carroeros",
  },
} satisfies IMyloCardEntry;
