import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Selene",
    es: "Selene",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, genera 2 oros para bajar Aliados de raza Titán.",
  flavorText:
    "Hija de los titanes, subió a los cielos y ocupó su trono de plata, desde ahí la creación solo parece un sueño.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          duration: "turn",
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Ally"],
          restrictedLineage: "titan",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1547,
    torSlug: "selene",
    catalogueName: "selene",
  },
} satisfies IMyloCardEntry;
