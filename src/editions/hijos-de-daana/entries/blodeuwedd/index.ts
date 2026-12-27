import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Blodeuwedd",
    es: "Blodeuwedd",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Blodeuwedd es el único Aliado declarado atacante gana 2 a la fuerza.",
  flavorText:
    "Custodia de la noche, señora de plata, ilumina mi solitaria existencia con tu luz.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
      condition: {
        kind: "max-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9012,
    torSlug: "blodeuwedd",
    catalogueName: "blodeuwedd",
  },
} satisfies IMyloCardEntry;
