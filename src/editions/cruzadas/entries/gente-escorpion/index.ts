import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Gente Escorpion",
    es: "Gente Escorpion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Descarta 1 carta de la mano de tu oponente al azar.",
  flavorText:
    "Ladrones y mercenarios se esconden en las arenas del desierto, listos para asesinar en nombre de cualquier causa.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
          },
          random: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8789,
    torSlug: "gente_escorpion",
    catalogueName: "gente escorpion",
  },
} satisfies IMyloCardEntry;
