import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Guerreros Egipcios",
    es: "Guerreros Egipcios",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Guerreros Egipcios es declarado atacante o bloqueador, sólo una vez por turno, puedes botar la carta superior de tu Mazo Castillo para que gane 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Somos soldados, no deseamos hacer otra cosa que ésta, dar la vida por nuestra gente, nuestra fe y nuestra patria.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "increase-own-force",
          amount: 2,
        },
      ],
      optional: 1,
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "increase-own-force",
          amount: 2,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1914,
    torSlug: "guerreros-egipcios",
    catalogueName: "guerreros egipcios",
  },
} satisfies IMyloCardEntry;
