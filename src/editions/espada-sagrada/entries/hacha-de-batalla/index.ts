import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Battle Axe",
    es: "Hacha de Batalla",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "draw"],
  abilityNotes: [
    "The bearer gains 2 Force and allows 1 additional draw at turn end.",
  ],
  abilityTextEs:
    "El portador de Hacha de Batalla gana + 2 a la fuerza y puede robar 1 carta extra al final del turno.",
  flavorText:
    "Gawein la escogió como su arma favorita, con ella puede matar a tres Gobllins de un solo golpe.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1417,
    torSlug: "hacha-de-batalla",
    catalogueName: "hacha de batalla",
    unityArtworkId: 541,
  },
} satisfies IMyloCardEntry;
