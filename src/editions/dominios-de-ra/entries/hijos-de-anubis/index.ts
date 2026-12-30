import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Hijos de Anubis",
    es: "Hijos de Anubis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "move-or-reorder"],
  abilityNotes: [
    "Ra #239. Cannot be countered. Shuffle up to three cards of any type from your Graveyard into your Castle.",
  ],
  abilityTextEs:
    "Hijos de Anubis no puede ser anulado. En tu Fase de Vigilia, elige 3 cartas de Aliado o Tótem de tu Cementerio y barájalas en tu Mazo Castillo.",
  flavorText:
    "Anubis tiene hijos mortales que caminan por la sombra profunda y preparan a los vivos en su ruta al Más Allá.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "ExcludeSelf"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          optional: 1,
          select: 1,
          maxCount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1866,
    torSlug: "hijos-de-anubis",
    catalogueName: "hijos de anubis",
  },
} satisfies IMyloCardEntry;
