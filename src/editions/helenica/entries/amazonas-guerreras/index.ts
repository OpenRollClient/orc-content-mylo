import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Amazonas Guerreras",
    es: "Amazonas Guerreras",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si hay otra Amazonas Guerreras en juego, su coste es 0.",
  flavorText:
    "Poderosas guerreras, protectoras de la feminidad. Tan sólo ellas conocen los secretos de Hera.",
  behavior: [],
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "none",
        amount: 0,
        selfOnly: 1,
        setCost: 0,
        condition: {
          kind: "controls-named-card",
          cardNameKey: "amazonas-guerreras",
          side: "any",
        },
      },
    ],
  },
  source: {
    recordId: 1606,
    torSlug: "amazonas-guerreras",
    catalogueName: "amazonas guerreras",
  },
} satisfies IMyloCardEntry;
