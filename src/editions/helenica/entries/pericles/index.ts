import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Pericles",
    es: "Pericles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Pericles entra en juego, todos los Aliados oponentes pierden 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Los hombres han de demostrar su valor, todos deberán participar en las decisiones de la polis.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1600,
    torSlug: "pericles",
    catalogueName: "pericles",
  },
} satisfies IMyloCardEntry;
