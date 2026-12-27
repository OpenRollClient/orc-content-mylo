import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Balduino",
    es: "Balduino",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Al finalizar cada turno en que haya atacado gana - 1 de fuerza permanentemente.",
  flavorText:
    "El primer rey cristiano de Tierra santa se debate entre el honor de su espada y su deber como monarca.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: -1,
          duration: "permanent",
        },
      ],
      condition: {
        kind: "source-attacking",
      },
    },
  ],
  source: {
    recordId: 8774,
    torSlug: "balduino",
    catalogueName: "balduino",
  },
} satisfies IMyloCardEntry;
