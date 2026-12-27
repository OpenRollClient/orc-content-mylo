import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Radjedef",
    es: "Radjedef",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 5,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para jugar a Radjedef debes destruir uno de tus Aliados. Radjedef gana tanta fuerza como fuerza tenga el Aliado destruido, permanentemente.",
  flavorText:
    "No creo en el mal, creo en el poder de las armas, en el asesinato. En tomar las armas en tus propias manos y usarlas contra quien te ha robado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
          },
        },
        {
          kind: "increase-own-force",
          amount: 0,
          duration: "permanent",
          dynamicAmount: "destroyed-force",
        },
      ],
      condition: {
        kind: "min-own-allies-in-play",
        count: 1,
      },
    },
  ],
  source: {
    recordId: 1916,
    torSlug: "radjedef",
    catalogueName: "radjedef",
  },
} satisfies IMyloCardEntry;
