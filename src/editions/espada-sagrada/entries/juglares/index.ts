import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Minstrels",
    es: "Juglares",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: ["Generate 1 Gold through turn end."],
  abilityTextEs: "Genera un oro hasta el final del turno.",
  flavorText:
    "Los seres del amor, los asombrados, otorgando amor, pensando en tiempos azules, o quizás dorados.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          duration: "turn",
          goldMode: "virtual-pool",
        },
      ],
    },
  ],
  source: {
    recordId: 1469,
    torSlug: "juglares",
    catalogueName: "juglares",
    unityArtworkId: 593,
  },
} satisfies IMyloCardEntry;
