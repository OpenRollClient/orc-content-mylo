import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Mac Cecht",
    es: "Mac Cecht",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente y sólo una vez por turno, puedes pagar 3 de Oro para hacer que un Aliado oponente vuelva a la Línea de Defensa.",
  flavorText:
    "El poderoso héroe tiene la misión de detener a los piratas de ultramar, quizás algún día podrá conocer la paz en el país de los eternos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 3,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      usesPerTurn: 1,
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8966,
    torSlug: "mac_cecht",
    catalogueName: "mac cecht",
  },
} satisfies IMyloCardEntry;
