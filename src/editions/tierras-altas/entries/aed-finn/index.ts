import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "295",
  name: {
    en: "Aed Finn",
    es: "Aed Finn",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["At your turn end you may regroup this attacker."],
  abilityTextEs: "En tu Fase Final puedes agrupar a Aed Finn.",
  flavorText:
    "Libertador de los celtas, él terminó con el yugo de los pictos, dándole forma a un nuevo futuro.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      optional: 1,
      condition: { kind: "source-attacking" },
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: { side: "own", area: "single", flags: ["SelfOnly"], lineage: "none" },
        },
      ],
    },
  ],
  source: {
    recordId: 9152,
    torSlug: "aed_finn",
    catalogueName: "aed finn",
  },
} satisfies IMyloCardEntry;
