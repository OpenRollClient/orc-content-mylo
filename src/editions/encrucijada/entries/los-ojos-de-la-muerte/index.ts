import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "352",
  name: {
    en: "Los Ojos de la Muerte",
    es: "Los Ojos de la Muerte",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "move-or-reorder"],
  abilityNotes: [
    "Ra #343. Destroy an Ally. If successful, recycle up to two cards from your Graveyard.",
  ],
  abilityTextEs: "Cancela una habilidad que afecte uno de tus Aliados, debes barajar ese Aliado.",
  flavorText:
    "Mira directo a mis ojos pequeño, mira cómo morirás y cómo has de fracasar. Te hago el favor de decirte esto: desaparece, no levantes tu espada, ya has sido derrotado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: { side: "any", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
        {
          kind: "move-card",
          amount: 2,
          requireDestroyed: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold", "ExcludeSelf"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          minCount: 0,
          maxCount: 2,
          optional: 1,
          select: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9339,
    torSlug: "los_ojos_de_la_muerte",
    catalogueName: "los ojos de la muerte",
  },
} satisfies IMyloCardEntry;
