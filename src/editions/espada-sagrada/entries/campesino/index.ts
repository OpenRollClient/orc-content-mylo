import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Peasant",
    es: "Campesino",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "generate-resource"],
  abilityNotes: [
    "During your vigil, destroy the Peasant to generate 1 Gold for this turn.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, destruye a Campesino para generar 1 oro por este turno.",
  flavorText:
    "El alimento del reino, la esperanza de una vida mejor, cuando la tierra es amable ellos son su voz y su espíritu.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          duration: "turn",
          goldMode: "virtual-pool",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1429,
    torSlug: "campesino",
    catalogueName: "campesino",
    unityArtworkId: 553,
  },
} satisfies IMyloCardEntry;
