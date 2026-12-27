import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "309",
  name: {
    en: "Levantar Castillo",
    es: "Levantar Castillo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Levantar Castillo para poner un Tótem de tu Cementerio en tu Línea de Apoyo sin pagar su coste.",
  flavorText:
    "Miles de construcciones se levantaron en la costa occidental, símbolo del poder celta en la zona.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Totem"],
          },
          fromZones: ["Graveyard"],
          toZone: "support",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Totem"],
        zones: ["Graveyard"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9166,
    torSlug: "levantar_castillo",
    catalogueName: "levantar castillo",
  },
} satisfies IMyloCardEntry;
