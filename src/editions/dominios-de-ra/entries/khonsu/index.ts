import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Khonsu",
    es: "Khonsu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Khonsu es declarado bloqueador, gana 2 a la fuerza.",
  flavorText:
    "La luna es mi rostro, no olvides buscarme en la noche absoluta. Soy lo único que te separa de los demonios que respiran en tu oído.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1900,
    torSlug: "khonsu",
    catalogueName: "khonsu",
  },
} satisfies IMyloCardEntry;
