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
  abilityFamilies: ["destroy"],
  abilityNotes: ["Destroy self to destroy one opposing Totem."],
  abilityTextEs: "Puedes destruir a Caballero Hospitalario para destruir un Tótem oponente.",
  flavorText:
    "La Orden de Malta agrupa a los mejores caballeros, muy pocos volverán a pisar tierras de occidente.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      alsoDuringCombat: 1,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: { side: "own", area: "all", flags: ["SelfOnly"], lineage: "none" },
        },
        {
          kind: "destroy",
          amount: 1,
          requireDestroyed: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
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
