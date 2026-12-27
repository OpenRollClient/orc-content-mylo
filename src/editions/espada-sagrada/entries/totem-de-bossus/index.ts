import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "208",
  name: {
    en: "Bossus Totem",
    es: "Tótem de Bossus",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish"],
  abilityNotes: [
    "Each regroup phase, the opponent banishes 1 card from their graveyard.",
  ],
  abilityTextEs:
    "En cada fase de agrupar, tu oponente destierra 1 carta de su cementerio.",
  flavorText:
    "El río corre con libertad, los Elfos Oscuros siguen sus misteriosos movimientos, mientras se marcha el sol.",
  behavior: [
    {
      trigger: "regroup",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1484,
    torSlug: "totem-de-bossus",
    catalogueName: "totem de bossus",
    unityArtworkId: 608,
  },
} satisfies IMyloCardEntry;
