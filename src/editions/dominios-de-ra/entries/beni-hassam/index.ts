import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Beni Hassam",
    es: "Beni Hassam",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Beni Hassam esté en juego, no se puede declarar ataque ni puedes hacer que tu oponente bote cartas de su Mazo Castillo.",
  flavorText:
    "Treinta y nueve tumbas... Es curioso como sólo la muerte nos enseña que es la vida, las nubes de la muerte no entrarán en mi alma, la vida no se entregará a la dulce luz del encuentro fatal.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        restrictionFlags: ["NoAttack"],
      },
      {
        side: "own",
        preventMill: 1,
      },
    ],
  },
  source: {
    recordId: 1889,
    torSlug: "beni-hassam",
    catalogueName: "beni hassam",
  },
} satisfies IMyloCardEntry;
