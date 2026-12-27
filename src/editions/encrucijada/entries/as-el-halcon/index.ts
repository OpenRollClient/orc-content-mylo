import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "337",
  name: {
    en: "As el Halcon",
    es: "As el Halcon",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "As el Halcón gana 2 a la fuerza cuando bloquea.",
  flavorText:
    "Sonrio al recordar la cara que pusiste cuando las arenas tragaban tu cuerpo, nada es verdad cuando entras en mis mortales desiertos. Seth estará complacido con tu muerte.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9324,
    torSlug: "as_el_halcon",
    catalogueName: "as el halcon",
  },
} satisfies IMyloCardEntry;
