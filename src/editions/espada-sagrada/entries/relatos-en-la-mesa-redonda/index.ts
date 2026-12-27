import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Tales at the Round Table",
    es: "Relatos en la Mesa Redonda",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, reveal your hand to the opponent.",
    "If it contains no Talisman, find a Talisman in your Castle and put it in hand.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, muestra la mano a tu oponente. Si no tienes ningún Talismán, busca uno de tu mazo castillo y pónlo en tu mano.",
  flavorText:
    "Las historias de los caballeros son contadas en este lugar sagrado, cada uno revelará sus andanzas cuando llegue su turno.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
          condition: {
            kind: "max-zone-count",
            count: 0,
            kindFlags: ["Talisman"],
            zones: ["Hand"],
            side: "own",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1476,
    torSlug: "relatos-en-la-mesa-redonda",
    catalogueName: "relatos en la mesa redonda",
    unityArtworkId: 600,
  },
} satisfies IMyloCardEntry;
