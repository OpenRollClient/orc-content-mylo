import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Renenutet",
    es: "Renenutet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Renenutet esté en juego, tus demás Aliados de raza Eterno ganan 1 a la fuerza.",
  flavorText:
    "Tiene carácter benéfico; es protectora del niño real y también diosa de la suerte. Está vinculada a la fertilidad y a las cosechas. A ella se le dedicaba la primera gota de agua, vino, cerveza y el primer pan.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "eternal",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1904,
    torSlug: "renenutet",
    catalogueName: "renenutet",
  },
} satisfies IMyloCardEntry;
