import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "179",
  name: {
    en: "Traductor de Palacio",
    es: "Traductor de Palacio",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Traductor de Palacio esté en tu Línea de Defensa, en tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para tomar un Aliado oponente en Línea de Ataque y ponerlo en tu Línea de Defensa hasta la Fase Final.",
  flavorText:
    "¿Qué mejor manera de introducir a un espía que con un traductor? Tendremos oídos en la cámara real.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1927,
    torSlug: "traductor-de-palacio",
    catalogueName: "traductor de palacio",
  },
} satisfies IMyloCardEntry;
