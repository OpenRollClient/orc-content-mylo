import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Falange",
    es: "Falange",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes 3 Falange en juego, ganan 2 a la fuerza hasta el final del turno.",
  flavorText:
    "La unidad básica de las tropas griegas, cada una vale más que cien hombres.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchSelfName"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 3,
        side: "own",
        cardNameKey: "falange",
      },
    },
  ],
  source: {
    recordId: 1661,
    torSlug: "falange",
    catalogueName: "falange",
  },
} satisfies IMyloCardEntry;
