import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Perro Fomor",
    es: "Perro Fomor",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes puedes destruir un Aliado que controles para que Perro Fomor gane 1 a la fuerza.",
  flavorText:
    "Devorador insaciable, una criatura tan asquerosa que la misma madre naturaleza vuelve la cabeza al verlo.",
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
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "increase-own-force",
          amount: 1,
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 9025,
    torSlug: "perro_fomor",
    catalogueName: "perro fomor",
  },
} satisfies IMyloCardEntry;
