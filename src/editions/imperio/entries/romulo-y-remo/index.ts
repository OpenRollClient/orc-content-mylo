import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Romulo y Remo",
    es: "Romulo y Remo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Carta Única. Rómulo y Remo genera 2 Oros. Al finalizar tu turno, puedes robar una carta extra.",
  flavorText:
    "Una loba los alimentaría y les daría su poder, ellos son nuestros padres y viven en nuestros espíritus.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          timing: "turn-end",
          fromZones: "castle",
          optional: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 8839,
    torSlug: "romulo_y_remo",
    catalogueName: "romulo y remo",
  },
} satisfies IMyloCardEntry;
