import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Caceria de Hipopotamo",
    es: "Caceria de Hipopotamo",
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
    "En tu Fase de Vigilia, juega Cacería de Hipopótamo para que todos tus Aliados de raza Eterno sean Indestructibles hasta la Fase Final.",
  flavorText:
    "La cacería es peligrosa, pero es mejor que ver como la pobreza consume a una familia.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "eternal",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 1942,
    torSlug: "caceria-de-hipopotamo",
    catalogueName: "caceria de hipopotamo",
  },
} satisfies IMyloCardEntry;
