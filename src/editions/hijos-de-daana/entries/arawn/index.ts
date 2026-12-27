import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Arawn",
    es: "Arawn",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Aliado que bloquee a Arawn debe ser destruido en la Fase Final.",
  flavorText:
    "El dios de la venganza y la muerte, su verdadera naturaleza se oculta tras la gría llama de su reino.",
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
    recordId: 8936,
    torSlug: "arawn",
    catalogueName: "arawn",
  },
} satisfies IMyloCardEntry;
