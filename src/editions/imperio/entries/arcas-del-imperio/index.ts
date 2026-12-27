import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Arcas del Imperio",
    es: "Arcas del Imperio",
  },
  kind: "gold",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, puedes destruir Arcas del Imperio para generar 2 Oros.",
  flavorText:
    "Entre más rico el imperio, más enemigos tiene, recuerda eso y gobernarás bien.",
  goldValue: 1,
  rules: {
    flags: ["Flash", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
        },
      ],
      usesPerTurn: 1,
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
    recordId: 8855,
    torSlug: "arcas_del_imperio",
    catalogueName: "arcas del imperio",
  },
} satisfies IMyloCardEntry;
