import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "Momia Andante",
    es: "Momia Andante",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado en juego gana 2 a la fuerza y no puede ser declarado atacante por el resto del Juego.",
  flavorText:
    "¡Quédate quieto! Estas muerto, cómo te vamos a meter al sarcófago si estas moviéndote tanto.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          protectionFlags: ["CannotAttack"],
        },
      ],
    },
  ],
  source: {
    recordId: 1946,
    torSlug: "momia-andante",
    catalogueName: "momia andante",
  },
} satisfies IMyloCardEntry;
