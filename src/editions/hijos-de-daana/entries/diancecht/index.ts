import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Diancecht",
    es: "Diancecht",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente elige un Aliado atacante para que vuelva a la Línea de Defensa.",
  flavorText:
    "El hechicero mueve sus piezas con orgullo, nadie escapa de su poder.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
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
    recordId: 8867,
    torSlug: "diancecht",
    catalogueName: "diancecht",
  },
} satisfies IMyloCardEntry;
