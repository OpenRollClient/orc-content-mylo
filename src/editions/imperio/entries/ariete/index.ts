import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Ariete",
    es: "Ariete",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: ["Machinery"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega a Ariete en tu Línea de Apoyo. En la Fase de Vigilia, sólo una vez por turno, puedes pagar 2 de Oro para que un Aliado gane 2 a la fuerza hasta el final del turno.",
  flavorText: "¿Una puerta cerrada? ¡No habrá barrera para el César!.",
  rules: {
    machineryAllyMinimum: 0,
    flags: ["SupportLineWeapon"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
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
    recordId: 8828,
    torSlug: "ariete",
    catalogueName: "ariete",
  },
} satisfies IMyloCardEntry;
