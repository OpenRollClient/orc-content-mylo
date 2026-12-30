import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Kernuac the Hunter",
    es: "Kernuac el Cazador",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy", "search", "banish"],
  abilityNotes: [
    "In your vigil, optionally destroy Kernuac to select 2 cards in the opposing Castle and banish them.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes destruir a Kernuac, El Cazador, para buscar 2 cartas del mazo castillo oponente y desterrarlas.",
  flavorText: "Un oscuro dragón contempla a su única presa, la humanidad.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: { side: "own", area: "all", flags: ["SelfOnly"], lineage: "none" },
        },
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "banished",
          minCount: 2,
          maxCount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1301,
    torSlug: "kernuac-el-cazador",
    catalogueName: "kernuac el cazador",
    unityArtworkId: 425,
  },
} satisfies IMyloCardEntry;
