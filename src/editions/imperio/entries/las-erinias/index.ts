import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Las Erinias",
    es: "Las Erinias",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Las Erinias entra en juego, destruye el Aliado oponente de mayor fuerza.",
  flavorText: "Su poder aterra el corazón de los más poderosos.",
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
            lineage: "none",
            flags: ["HighestForce"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8806,
    torSlug: "las_erinias",
    catalogueName: "las erinias",
  },
} satisfies IMyloCardEntry;
