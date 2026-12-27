import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "330",
  name: {
    en: "Olabisi",
    es: "Olabisi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Olabisi no puede ser declarado atacante. En respuesta a la Fase de Asignación de Daño, destruye Olabisi para barajar 4 cartas.",
  flavorText:
    "Quisiera saber qué debo hacer para alcanzar la felicidad, cuando veo a mi pueblo en una tristeza tan grande. Soy la suma sacerdotisa de Isis, debo tener una respuesta antes que lleguen las tormentas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 4,
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
        },
      ],
      responseTriggers: ["damage-assignment"],
      triggerFilter: {
        side: "any",
      },
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["BlockOnly"],
  },
  source: {
    recordId: 9317,
    torSlug: "olabisi",
    catalogueName: "olabisi",
  },
} satisfies IMyloCardEntry;
