import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Neit",
    es: "Neit",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 6,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Neit esté en juego, tus demás Aliados de raza Desafiante son indestructibles.",
  flavorText:
    "El poderoso señor de la guerra defiende a su raza, con fuego, acero y una pasión pura como el viento.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 0,
        lineage: "challenger",
        flags: ["GrantsIndestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9015,
    torSlug: "neit",
    catalogueName: "neit",
  },
} satisfies IMyloCardEntry;
