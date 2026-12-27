import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Escorpion",
    es: "Escorpion",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Escorpión esté en juego, tus Aliados pueden ser declarados atacantes el turno que entran en juego.",
  flavorText:
    "La furia del desierto es acero y es fuego; es destrucción. Oponerse a los invasores fue sencillo, el problema es domar a tu propia raza, a tu propio pueblo. ¿Qué hay que hacer? Someter o gobernar.",
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 0,
        lineage: "none",
        flags: ["GrantsAttackOnEntry"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1842,
    torSlug: "escorpion",
    catalogueName: "escorpion",
  },
} satisfies IMyloCardEntry;
