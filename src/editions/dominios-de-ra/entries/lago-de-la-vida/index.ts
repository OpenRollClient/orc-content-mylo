import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Lago de la Vida",
    es: "Lago de la Vida",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 Oros para que un Arma o Tótem en juego pierda su Habilidad hasta la Fase Final.",
  flavorText:
    "Todo florece en este mundo, la fuerza vital viene de este hermoso lago, fundado en el centro del universo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1894,
    torSlug: "lago-de-la-vida",
    catalogueName: "lago de la vida",
  },
} satisfies IMyloCardEntry;
