import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Guerrero Escorpión",
    es: "Guerrero Escorpión",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Escorpión esté en juego, tus Aliados pueden ser declarados atacantes el turno que entran en juego.",
  flavorText:
    "La furia del desierto es acero y es fuego; es destrucción. Oponerse a los invasores fue sencillo, el problema es domar a tu propia raza, a tu propio pueblo. ¿Qué hay que hacer? Someter o gobernar.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      optional: 1,
      condition: { kind: "declared-attack", count: 2, nameWord: "guerrero" },
      operations: [{ kind: "draw", amount: 1 }],
    },
  ],
  rules: {
    cardNameKey: "guerrero-escorpion",
    flags: ["AttackOnEntry"],
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 0,
        lineage: "none",
        flags: ["GrantsAttackOnEntry"],
      },
    ],
  },
  source: {
    recordId: 1842,
    torSlug: "escorpion",
    catalogueName: "escorpion",
  },
} satisfies IMyloCardEntry;
