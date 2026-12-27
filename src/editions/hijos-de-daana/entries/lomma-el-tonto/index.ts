import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Lomma el Tonto",
    es: "Lomma el Tonto",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, sólo una vez por turno, paga 2 de Oro para robar 2 cartas.",
  flavorText:
    "Sus profesías son extrañas y sus palabras parecen débiles, pero una fuerza oscura corre por sus venas.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 8967,
    torSlug: "lomma_el_tonto",
    catalogueName: "lomma el tonto",
  },
} satisfies IMyloCardEntry;
