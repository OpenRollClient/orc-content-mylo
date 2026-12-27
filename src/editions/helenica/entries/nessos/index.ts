import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Nessos",
    es: "Nessos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Nessos entra en juego, puedes destruir un Aliado de raza Héroe oponente.",
  flavorText:
    "Cruel y vengativo, será su mano la que ponga fin a la vida de tantos héroes.",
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
      optional: 1,
    },
  ],
  source: {
    recordId: 1620,
    torSlug: "nessos",
    catalogueName: "nessos",
  },
} satisfies IMyloCardEntry;
