import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Pilum",
    es: "Pilum",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Pilum es declarado atacante o bloqueador, tu oponente debe botar una carta.",
  flavorText:
    "Una lanza cruzó el firmamento, eso bastó para cambiar la historia.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8829,
    torSlug: "pilum",
    catalogueName: "pilum",
  },
} satisfies IMyloCardEntry;
