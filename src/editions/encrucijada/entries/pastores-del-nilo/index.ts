import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "350",
  name: {
    en: "Pastores del Nilo",
    es: "Pastores del Nilo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes dos cuartas iguales en juego puedes buscar una copia en el Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Inocente, cuida a tus animales, que te importen gobiernos y guerras, debes ser puro como el sol que da vida a la tierra del Ken.",
  behavior: [],
  deferredReason:
    "Requires checking for two identical card copies in play and searching Castle specifically for a third copy matching that cardNameKey.",
  source: {
    recordId: 9337,
    torSlug: "pastores_del_nilo",
    catalogueName: "pastores del nilo",
  },
} satisfies IMyloCardEntry;
