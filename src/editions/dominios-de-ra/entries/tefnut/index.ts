import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Tefnut",
    es: "Tefnut",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes destruir a Tefnut para destruir un Aliado oponente.",
  flavorText:
    "El rocío dibuja tu rostro, sé que te llevarás mi sed el día que muera, bondadosa diosa de la mañana.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1896,
    torSlug: "tefnut",
    catalogueName: "tefnut",
  },
} satisfies IMyloCardEntry;
