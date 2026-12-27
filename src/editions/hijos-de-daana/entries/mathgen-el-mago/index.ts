import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Mathgen el Mago",
    es: "Mathgen el Mago",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Mathgen el Mago entra en juego, puedes tomar un Tótem oponente y ponerlo en tu Línea de Apoyo permanentemente.",
  flavorText:
    "¡Moveré las montañas y moleré con ellas a esos malditos fomores!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
          duration: "permanent",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8893,
    torSlug: "mathgen_el_mago",
    catalogueName: "mathgen el mago",
  },
} satisfies IMyloCardEntry;
