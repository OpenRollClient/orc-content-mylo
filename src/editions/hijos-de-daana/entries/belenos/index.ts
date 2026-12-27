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
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Belenos entra en juego puedes devolver un Aliado de tu Cementerio a tu Mano.",
  flavorText:
    "La luz solar, la fuerza vital y el nacimiento, son sus esferas de poder.",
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
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          optional: 1,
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
