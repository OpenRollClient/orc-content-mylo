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
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Merodeador es destruido, puedes barajar tantas cartas de tu Cementerio en tu Mazo Castillo como fuerza tenga Merodeador.",
  flavorText:
    "Las criaturas que asaltan los mágicos caminos que unen a los mundos, nada escapará de sus fauces.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "destroyed-force",
          optional: 1,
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
