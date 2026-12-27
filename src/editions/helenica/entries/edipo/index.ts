import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Edipo",
    es: "Edipo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Edipo entra en juego, destruye un Aliado de raza Héroe oponente.",
  flavorText:
    "Para algunos héroes no habrá gloria, sólo tragedia, dolor y muerte.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "hero",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1538,
    torSlug: "edipo",
    catalogueName: "edipo",
  },
} satisfies IMyloCardEntry;
