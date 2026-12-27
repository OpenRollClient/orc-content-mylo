import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Caballero Hospitalario",
    es: "Caballero Hospitalario",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Caballero Hospitalario para destruir un Tótem oponente.",
  flavorText:
    "La Orden de Malta agrupa a los mejores caballeros, muy pocos volverán a pisar tierras de occidente.",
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
            zones: ["Support"],
            kindFlags: ["Totem"],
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
    },
  ],
  source: {
    recordId: 8752,
    torSlug: "caballero_hospitalario",
    catalogueName: "caballero hospitalario",
  },
} satisfies IMyloCardEntry;
