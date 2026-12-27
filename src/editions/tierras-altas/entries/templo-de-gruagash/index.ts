import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "317",
  name: {
    en: "Templo de Gruagash",
    es: "Templo de Gruagash",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros para destruir un Tótem oponente.",
  flavorText:
    "Las cosechas ardían sencillamente bajo el poder de Gruagash, el señor de las llamas no tiene compasión.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9174,
    torSlug: "templo_de_gruagash",
    catalogueName: "templo de gruagash",
  },
} satisfies IMyloCardEntry;
