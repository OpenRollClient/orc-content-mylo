import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "342",
  name: {
    en: "Ta-Bitjet",
    es: "Ta-Bitjet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ta-Bitjet sólo puede ser declarado atacante si tienes 6 o más Oros en juego.",
  flavorText:
    "La esposa de Horus duerme en una cama de ébano, pero es una poderosa guerrera y una amante gloriosa. Quizás el veneno que corre por su sangre sea la razón de su inmenso poder.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-gold-in-play",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "max-zone-count",
          count: 5,
          kindFlags: ["Gold"],
          zones: ["GoldPlay"],
          side: "own",
        },
        grantedProtectionFlags: ["CannotAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9329,
    torSlug: "ta_-_bitjet",
    catalogueName: "ta-bitjet",
  },
} satisfies IMyloCardEntry;
