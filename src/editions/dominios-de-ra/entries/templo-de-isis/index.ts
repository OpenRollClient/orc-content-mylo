import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "218",
  name: {
    en: "Templo de Isis",
    es: "Templo de Isis",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["uniqueness", "banish", "resource-cost", "move-or-reorder"],
  abilityNotes: [
    "Toolkit 2026 30/32. You may control one copy. Once during your Vigil, banish a hand card to take the last two Castle cards directly into your hand.",
    "Mythos pays this cost with the first eligible hand card in board order. The transfer does not count as drawing.",
  ],
  abilityTextEs:
    "En Batalla Mitológica, puedes descartar una carta para que un Aliado oponente vuelva a la Línea de Defensa.",
  flavorText:
    "¿Cuál es la verdadera naturaleza de Isis?, preguntó el maestro. La misma que la de una mujer, contestó la valerosa alumna; todos los misterios del universo estaban frente a los ojos del profesor.",
  rules: {
    auras: [{ side: "own", cardNameKey: "templo-de-isis", uniqueInPlay: 1 }],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          fromZones: ["Castle"],
          toZone: "hand",
          bottomOnly: 1,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-from-zone",
          choosePayment: 1,
          amount: 1,
          zones: ["Hand"],
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1966,
    torSlug: "templo-de-isis",
    catalogueName: "templo de isis",
  },
} satisfies IMyloCardEntry;
