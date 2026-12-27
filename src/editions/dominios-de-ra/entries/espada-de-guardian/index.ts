import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Espada de Guardian",
    es: "Espada de Guardian",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Espada de Guardián gana 2 a la fuerza. Si el portador es declarado bloqueador , gana 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "No posarás mientras siga vivo, nadie contaminará el templo. ¡Lo juro por Isis!.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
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
    recordId: 1959,
    torSlug: "espada-de-guardian",
    catalogueName: "espada de guardian",
  },
} satisfies IMyloCardEntry;
