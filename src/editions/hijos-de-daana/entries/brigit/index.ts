import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Brigit",
    es: "Brigit",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Brigit esté en juego, todos tus demás Aliados de raza Desafiante son indesterrables e indestructibles.",
  flavorText:
    "La hermosa diosa suspira por su pueblo, con el dolor de un millón de años de tristeza.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 0,
        lineage: "challenger",
        flags: ["GrantsIndestructible", "GrantsUnbanishable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8866,
    torSlug: "brigit",
    catalogueName: "brigit",
  },
} satisfies IMyloCardEntry;
