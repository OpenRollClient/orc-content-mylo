import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Purificar Escencias",
    es: "Purificar Escencias",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En la Fase de Asignación de Daño, juega Purificar Escencias para reducir todo el daño a 0.",
  flavorText:
    "Espíritus malignos infestan la noche, mi poder los transforma en ka puro. El mundo debe mantener libre de la maligna polución de Apophis.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          duration: "combat",
          preventKind: "combat-damage",
        },
      ],
    },
  ],
  source: {
    recordId: 1805,
    torSlug: "purificar-escencias",
    catalogueName: "purificar escencias",
  },
} satisfies IMyloCardEntry;
