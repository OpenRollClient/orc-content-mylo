import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Cluricaun",
    es: "Cluricaun",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes puedes desterrar a Cluricaun para destruir un Aliado oponente que porte Arma.",
  flavorText:
    "Duendes traviesos llenan los bosques con sus hechizos, cuidado, no los hagas enojar, es posible que jamás te volvamos a ver.",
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
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresWeapon"],
          },
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9009,
    torSlug: "cluricaun",
    catalogueName: "cluricaun",
  },
} satisfies IMyloCardEntry;
