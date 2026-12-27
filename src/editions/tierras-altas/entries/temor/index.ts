import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "346",
  name: {
    en: "Temor",
    es: "Temor",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos los Aliados de Raza Sombra en juego ganan 2 a la fuerza hasta la fase final.",
  flavorText:
    "Corran peque–os humanos mi poder es demasiado para ustedes y sus peque–os reinos",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "all",
            lineage: "shadow",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9203,
    torSlug: "temor",
    catalogueName: "temor",
  },
} satisfies IMyloCardEntry;
