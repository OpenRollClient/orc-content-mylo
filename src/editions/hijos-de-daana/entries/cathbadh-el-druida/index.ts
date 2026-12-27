import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Cathbadh el Druida",
    es: "Cathbadh el Druida",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes puedes pagar 4 de Oro para que el Aliado oponente de mayor fuerza pierda 2 a la fuerza.",
  flavorText:
    "Consejero y sabio irlandés, su misión fue auxiliar a los grandes héroes cuando éstos buscaron refugio.",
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
      goldCost: 4,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["HighestForce"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9031,
    torSlug: "cathbadh_el_druida",
    catalogueName: "cathbadh el druida",
  },
} satisfies IMyloCardEntry;
