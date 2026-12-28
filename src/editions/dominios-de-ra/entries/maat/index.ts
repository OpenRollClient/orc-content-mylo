import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Maat",
    es: "Maat",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puede atacar el turno que entra en juego, sí hace daño al Mazo Castillo este turno, tu oponente debe botar 2 cartas.",
  flavorText:
    "El alma debe ser llevada a juicio, pesada. La entrada a la tierra inmortal es dura, sólo tu sabes qué destino ha de tomar tu alma.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 1825,
    torSlug: "maat",
    catalogueName: "maat",
  },
} satisfies IMyloCardEntry;
