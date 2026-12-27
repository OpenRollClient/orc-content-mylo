import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Pedro el Ermitaño",
    es: "Pedro el Ermitaño",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes descartar 1 carta para que Pedro el Ermitaño no pueda ser afectado por Talismanes hasta el final del turno.",
  flavorText:
    "Suyo fue el don de la palabra, pero su locura infestaba cada una de sus palabras.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          protectionFlags: ["ImmuneTalismans"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8741,
    torSlug: "pedro_el_ermitano",
    catalogueName: "pedro el ermitao",
  },
} satisfies IMyloCardEntry;
