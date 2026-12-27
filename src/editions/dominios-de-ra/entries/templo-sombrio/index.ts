import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "216",
  name: {
    en: "Templo Sombrio",
    es: "Templo Sombrio",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Templo Sombrío esté en juego, en tu Fase de Vigilia, puedes pagar 2 Oros para que puedas jugar con tu Cementerio hasta la Fase Final.",
  flavorText:
    "Capitulemos, hermano mío, observemos la creación, dime seriamente ¿quién de los dos ha ganado? El hombre ha abrazado la sombra libremente.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "play-permission",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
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
    recordId: 1964,
    torSlug: "templo-sombrio",
    catalogueName: "templo sombrio",
  },
} satisfies IMyloCardEntry;
