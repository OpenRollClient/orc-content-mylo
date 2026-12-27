import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Abbey Lubber",
    es: "Abbey Lubber",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Abbey Lubber entre en juego, todos tus Oros en la zona de Destierro pasan a tu Cementerio.",
  flavorText: "Los condenados viven en un mundo helado y sin luz.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Banished"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Banished"],
          toZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    recordId: 8879,
    torSlug: "abbey_lubber",
    catalogueName: "abbey lubber",
  },
} satisfies IMyloCardEntry;
