import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Eochy",
    es: "Eochy",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar Eochy atacante, elige un Aliado oponente para que deba bloquearlo.",
  flavorText:
    "Alto rey de los hombres: ¿cómo fue tu salvaje corazón a enamorarse de un ser imposible?",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "force-block",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8968,
    torSlug: "eochy",
    catalogueName: "eochy",
  },
} satisfies IMyloCardEntry;
