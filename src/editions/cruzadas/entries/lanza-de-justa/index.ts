import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Lanza de Justa",
    es: "Lanza de Justa",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a finalizar el turno, si el aliado oponente que bloqueó al portador de Lanza de Justa no fue destruido, vuelve a la mano.",
  flavorText:
    "Derribaré contigo a los enemigos que se atrevan a desafiar el honor de mi escudo.",
  behavior: [
    {
      trigger: "bearer-blocker-survived",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            bearerBlockerOnly: 1,
          },
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8763,
    torSlug: "lanza_de_justa",
    catalogueName: "lanza de justa",
  },
} satisfies IMyloCardEntry;
