import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Merodeador",
    es: "Merodeador",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Daana Anniversary. Optionally shuffle cards equal to Force at destruction."],
  abilityTextEs:
    "Si Merodeador es destruido, puedes barajar tantas cartas de tu Cementerio en tu Mazo Castillo como fuerza tenga Merodeador.",
  flavorText:
    "Las criaturas que asaltan los mágicos caminos que unen a los mundos, nada escapará de sus fauces.",
  behavior: [
    {
      trigger: "destroyed",
      optional: 1,
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          dynamicAmount: "destroyed-force",
          exactCount: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8951,
    torSlug: "merodeador",
    catalogueName: "merodeador",
  },
} satisfies IMyloCardEntry;
