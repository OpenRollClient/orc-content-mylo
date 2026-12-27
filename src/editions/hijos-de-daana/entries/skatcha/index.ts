import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "180",
  name: {
    en: "Skatcha",
    es: "Skatcha",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Cuchulain está en juego, Skatcha gana 2 a la fuerza.",
  flavorText:
    "La gran guerrera escogió la soledad, sus secretos serán tan sólo para el elegido.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 2,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "any",
          cardNameKey: "cuchulain",
        },
        cap: 2,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9037,
    torSlug: "skatcha",
    catalogueName: "skatcha",
  },
} satisfies IMyloCardEntry;
