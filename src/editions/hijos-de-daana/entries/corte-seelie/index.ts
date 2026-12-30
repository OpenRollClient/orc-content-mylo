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
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Daana Anniversary. Boost friendly Allies through turn end without an attack declaration.",
  ],
  abilityTextEs:
    "En respuesta a la declaración de un ataque, juega Corte Seelie para que tus Aliados ganen 1 a la fuerza hasta la Fase Final.",
  flavorText: "Los seres de la luz tienen su corte, precedida por una justa reina Sidhe.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          duration: "turn",
          target: { side: "own", area: "all", flags: [], lineage: "none", kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 8908,
    torSlug: "corte_seelie",
    catalogueName: "corte seelie",
  },
} satisfies IMyloCardEntry;
