import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Ambrosia",
    es: "Ambrosia",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["temporary-control"],
  abilityNotes: ["Hellenic anniversary #129. Cost updated to 4 Gold."],
  abilityTextEs:
    "Toma un Tótem de la Línea de Apoyo oponente y ponlo en tu Línea de Apoyo. Se considera uno de tus Tótem mientras permanezca en juego.",
  flavorText: "El néctar libera nuestras Almas ¿Serás digno de beber con los dioses?",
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
    },
  ],
  source: {
    recordId: 8840,
    torSlug: "ambrosia",
    catalogueName: "ambrosia",
  },
} satisfies IMyloCardEntry;
