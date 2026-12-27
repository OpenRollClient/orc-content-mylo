import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Amon",
    es: "Amon",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Las Habilidades oponentes que afecten a Amón cuestan 2 Oros adicionales. Mientras Amón esté en juego, en tu Fase de Vigilia, sólo una vez por turno, puedes pagar 4 Oros para buscar un Aliado de raza Eterno de coste 5 o menos y ponerlo en juego sin pagar su coste. Carta Única.",
  flavorText:
    "El padre de la creación esta cansado, ahora se conforma con ver a sus hijos jugando a ser los amos absolutos del universo. Aunque de vez en cuando, es excelente recordarles quién manda.",
  behavior: [],
  deferredReason:
    "Requires a targeting-tax passive making opposing abilities that affect Amon cost 2 additional Gold.",
  source: {
    recordId: 1749,
    torSlug: "amon",
    catalogueName: "amon",
  },
} satisfies IMyloCardEntry;
