import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Socrates",
    es: "Socrates",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, Sócrates genera 2 oros para jugar Talismánes.",
  flavorText:
    "El filósofo prefiere morir envenenado antes que negar aquello que predica.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          duration: "turn",
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Talisman"],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1608,
    torSlug: "socrates",
    catalogueName: "socrates",
  },
} satisfies IMyloCardEntry;
