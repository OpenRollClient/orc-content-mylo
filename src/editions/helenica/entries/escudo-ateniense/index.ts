import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Escudo Ateniense",
    es: "Escudo Ateniense",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Su portador gana 3 a la fuerza cuando bloquea.",
  flavorText:
    "Efectiva protección en contra de los ataques enemigos, nada penetrará sus firmes capas de acero.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1649,
    torSlug: "escudo-ateniense",
    catalogueName: "escudo ateniense",
  },
} satisfies IMyloCardEntry;
