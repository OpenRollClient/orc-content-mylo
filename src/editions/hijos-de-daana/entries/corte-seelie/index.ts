import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Corte Seelie",
    es: "Corte Seelie",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de un ataque, juega Corte Seelie para que tus Aliados ganen 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Los seres de la luz tienen su corte, precedida por una justa reina Sidhe.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8908,
    torSlug: "corte_seelie",
    catalogueName: "corte seelie",
  },
} satisfies IMyloCardEntry;
