import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "145",
  name: {
    en: "Scottish Claymore",
    es: "Scottish",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: [
    "Give the bearer 2 Force if it is a Faerie or 1 Force otherwise.",
  ],
  abilityTextEs:
    "Si su portador es un Faerie, gana + 2 a la fuerza. Si su portador no es un Faerie, gana + 1 a la fuerza.",
  flavorText:
    "Forjada en las alturas del mundo, traída a los hombres de la mano de un ángel.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
      {
        condition: "bearer-lineage",
        amount: 1,
        lineage: "faerie",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1421,
    torSlug: "scotish",
    catalogueName: "scotish",
    unityArtworkId: 545,
  },
} satisfies IMyloCardEntry;
