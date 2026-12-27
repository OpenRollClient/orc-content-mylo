import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "335",
  name: {
    en: "Neema",
    es: "Neema",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Neema es declarado bloqueador gana 1 a la fuerzas por cada Oro que tengas en juego.",
  flavorText:
    "La hija de los mercaderes más ricos, ahora es una virgen del templo de Isis. Quizás el corazón de los hombres jamás encuentre la paz, pero ella está dispuesta a comenzar su búsqueda.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-gold-in-play",
        amount: 1,
        lineage: "none",
        conditionGate: {
          kind: "source-blocking",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9322,
    torSlug: "neema",
    catalogueName: "neema",
  },
} satisfies IMyloCardEntry;
