import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Xiphos",
    es: "Xiphos",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Xiphos es declarado atacante, gana 1 a la fuerza y tiene la prioridad en Guerra de Talismánes.",
  flavorText: "Espada mia, seremos uno al momento de enfrentar lo desconocido.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer-if-attacking",
        lineage: "none",
      },
    ],
    bearer: {
      responsePriority: 1,
    },
  },
  behavior: [],
  source: {
    recordId: 1573,
    torSlug: "xiphos",
    catalogueName: "xiphos",
  },
} satisfies IMyloCardEntry;
