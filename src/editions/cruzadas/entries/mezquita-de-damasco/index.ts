import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Mezquita de Damasco",
    es: "Mezquita de Damasco",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, todos los aliados en juego pierden sus habilidades.",
  flavorText: "Hermosa, resplandeciente, una joya para la fe.",
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "combat",
        },
      ],
    },
  ],
  source: {
    recordId: 8738,
    torSlug: "mezquita_de _damasco",
    catalogueName: "mezquita de damasco",
  },
} satisfies IMyloCardEntry;
