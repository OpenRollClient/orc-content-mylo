import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "210",
  name: {
    en: "Brazaletes",
    es: "Brazaletes",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Brazaletes gana 2 a la fuerza cuando bloquea.",
  flavorText:
    "Hechos con el metal que Hefestos inventó, protegen a su usuario como lo haría una armadura.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1722,
    torSlug: "brazaletes",
    catalogueName: "brazaletes",
  },
} satisfies IMyloCardEntry;
