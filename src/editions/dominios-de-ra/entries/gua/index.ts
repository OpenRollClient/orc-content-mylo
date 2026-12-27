import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Gua",
    es: "Gua",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros y subir uno de tus Aliados a tu Mano para destruir un Tótem oponente.",
  flavorText:
    "Realmente has de tener mucha práctica para diferenciar un milagro de un engaño. Yo no creo en magia; para mí todo tiene un significado claro, científico, racional.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "destroy",
          amount: 1,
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
      activationCosts: [
        {
          kind: "return-own-to-hand",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1850,
    torSlug: "gua",
    catalogueName: "gua",
  },
} satisfies IMyloCardEntry;
