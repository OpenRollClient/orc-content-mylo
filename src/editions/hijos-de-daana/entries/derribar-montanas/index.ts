import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Derribar Montañas",
    es: "Derribar Montañas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Juega Derribar Montañas para destruir un Tótem oponente.",
  flavorText: "¡Las montañas de Irlanda serán un arma contra el mal!.",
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
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8911,
    torSlug: "derribar_montanas",
    catalogueName: "derribar montaas",
  },
} satisfies IMyloCardEntry;
