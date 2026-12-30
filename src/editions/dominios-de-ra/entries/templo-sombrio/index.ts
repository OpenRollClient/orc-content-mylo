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
  printedKeywords: ["Errante"],
  abilityFamilies: ["uniqueness", "play-permission", "search"],
  abilityNotes: [
    "Relatos de Dominios de Ra. One in play. Once in your Vigil play an Ally from your graveyard at its normal cost.",
  ],
  abilityTextEs:
    "Mientras Templo Sombrío esté en juego, en tu Fase de Vigilia, puedes pagar 2 Oros para que puedas jugar con tu Cementerio hasta la Fase Final.",
  flavorText:
    "Capitulemos, hermano mío, observemos la creación, dime seriamente ¿quién de los dos ha ganado? El hombre ha abrazado la sombra libremente.",
  rules: { flags: ["Errante"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          minCount: 1,
          maxCount: 1,
          placement: "paid-play",
          invokeTrigger: "enter",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
        },
      ],
    },
  ],
  source: {
    recordId: 1964,
    torSlug: "templo-sombrio",
    catalogueName: "templo sombrio",
  },
} satisfies IMyloCardEntry;
