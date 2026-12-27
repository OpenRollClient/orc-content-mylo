import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "238",
  name: {
    en: "Ptolomeo II",
    es: "Ptolomeo II",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Paga 4 Oros para prevenir que una de tus cartas en juego sea afectada por una habilidad oponente.",
  flavorText:
    "Yo tomaré la obra de Alejandro y la llevaré hasta las estrellas. Nadie podrá olvidar esta sagrada tierra, Egipto ha de vivir por siempre.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 4,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingEffects"],
        },
      ],
      optional: 1,
      responseTriggers: ["ability-activation", "card-play"],
    },
  ],
  source: {
    recordId: 9225,
    torSlug: "ptolomeo_ii",
    catalogueName: "ptolomeo ii",
  },
} satisfies IMyloCardEntry;
