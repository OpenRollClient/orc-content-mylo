import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Belenos",
    es: "Belenos",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: ["Daana Anniversary. Optional recovery of any card on entry."],
  abilityTextEs:
    "Cuando Belenos entra en juego puedes devolver un Aliado de tu Cementerio a tu Mano.",
  flavorText: "La luz solar, la fuerza vital y el nacimiento, son sus esferas de poder.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          fromZones: ["Graveyard"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8870,
    torSlug: "belenos",
    catalogueName: "belenos",
  },
} satisfies IMyloCardEntry;
