import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "296",
  name: {
    en: "Ruthven",
    es: "Ruthven",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Ruthven entra en juego, puedes agrupar un Oro.",
  flavorText:
    "Tu gente llegó del norte, pero se quedó en la isla y desde entonces escocés fue su destino para siempre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "untap-paid",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9153,
    torSlug: "ruthven",
    catalogueName: "ruthven",
  },
} satisfies IMyloCardEntry;
