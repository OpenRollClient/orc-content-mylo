import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "327",
  name: {
    en: "Facham",
    es: "Facham",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "draw"],
  abilityNotes: ["One Gold. Sacrifice during Talisman War to draw one."],
  abilityTextEs: "En Guerra de Talismanes puedes destruir a Facham para robar una carta",
  flavorText:
    "Un poco de todo, un ojo, una nariz, una pierna, una orejaÉ En fin,incompleto, puedes probar mis conjuros, a ver si son debiles",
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
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9184,
    torSlug: "facham",
    catalogueName: "facham",
  },
} satisfies IMyloCardEntry;
