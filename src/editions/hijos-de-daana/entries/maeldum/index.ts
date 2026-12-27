import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "179",
  name: {
    en: "Maeldum",
    es: "Maeldum",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Maeldum es declarado atacante, debe ser destruido.",
  flavorText:
    "Sus viajes lo llevarán más allá del horizonte, hasta la tierra de los muertos.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 9036,
    torSlug: "maeldum",
    catalogueName: "maeldum",
  },
} satisfies IMyloCardEntry;
