import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Demetrios",
    es: "Demetrios",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Demetrios es declarado atacante, pierde 1 a la fuerza.",
  flavorText:
    "El dios contempla al mundo sobre una nube, pero sabe que ni siquiera los poderosos señores del olimpo podrán sobrevivir al invierno de los tiempos.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: -1,
        },
      ],
    },
  ],
  source: {
    recordId: 1591,
    torSlug: "demetrios",
    catalogueName: "demetrios",
  },
} satisfies IMyloCardEntry;
