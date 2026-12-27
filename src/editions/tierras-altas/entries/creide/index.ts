import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "283",
  name: {
    en: "Creide",
    es: "Creide",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar Bloqueador a Creide, puedes elegir un Aliado Atacante oponente para que vuelva a la Línea de Defensa.",
  flavorText:
    "En su corte se reunían aquellos Gidhes que buscaban la paz, iluminando la profunda noche.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          fromZones: ["Attack"],
          toZone: "defense",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9140,
    torSlug: "creide",
    catalogueName: "creide",
  },
} satisfies IMyloCardEntry;
