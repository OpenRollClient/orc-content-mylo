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
  abilityFamilies: ["destroy", "modify-force"],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes puedes destruir un Aliado que controles para que Perro Fomor gane 1 a la fuerza.",
  flavorText:
    "Devorador insaciable, una criatura tan asquerosa que la misma madre naturaleza vuelve la cabeza al verlo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          asCost: 1,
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
          requireDestroyed: 1,
          duration: "permanent",
          amount: 1,
        },
      ],
      unlimitedUses: 1,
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
