import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Cangrejo Oscuro",
    es: "Cangrejo Oscuro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 5,
  force: 7,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cangrejo Oscuro no puede ser agrupado. En respuesta a tu Fase de Agrupación puedes pagar 4 de Oro para agrupar a Cangrejo Oscuro.",
  flavorText: "No muy inteligente, no muy veloz, pero demasiado poderoso.",
  behavior: [
    {
      trigger: "regroup",
      goldCost: 4,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "source-attacking",
      },
    },
  ],
  rules: {
    protectionFlags: ["CannotRegroup"],
  },
  source: {
    recordId: 8944,
    torSlug: "cangrejo_oscuro",
    catalogueName: "cangrejo oscuro",
  },
} satisfies IMyloCardEntry;
