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
  cost: 2,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si hay otra Amazonas Guerreras en juego, su coste es 0.",
  flavorText:
    "Poderosas guerreras, protectoras de la feminidad. Tan sólo ellas conocen los secretos de Hera.",
  rules: {
    flags: ["AttackOnEntry"],
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "none",
        amount: 0,
        selfOnly: 1,
        fromZones: ["Hand"],
        setCost: 0,
        condition: {
          kind: "min-zone-count",
          count: 2,
          kindFlags: ["Ally"],
          zones: ["Defense", "Attack"],
          cardNameKey: "amazonas-guerreras",
          side: "own",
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
