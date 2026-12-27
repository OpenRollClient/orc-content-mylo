import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Mercaderes Fenicios",
    es: "Mercaderes Fenicios",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Ambos jugadores destruyen un Aliado en juego.",
  flavorText:
    "Los mercaderes viajan por el mediterráneo, sus productos son bien valorados tanto por griegos, como por los persas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1711,
    torSlug: "mercaderes-fenicios",
    catalogueName: "mercaderes fenicios",
  },
} satisfies IMyloCardEntry;
