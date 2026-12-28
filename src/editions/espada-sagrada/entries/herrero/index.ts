import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "225",
  name: {
    en: "Blacksmith",
    es: "Herrero",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["generate-resource", "resource-cost"],
  abilityNotes: [
    "During Vigil, move this Gold from Reserve to Paid to generate two Gold for Weapon plays this turn.",
    "The 2026 Toolkit update for Primer Bloque Extendido removed destruction on ability loss. See https://blog.myl.cl/toolkit-primer-bloque-2026/ and Toolkit Oracle v1.1, p. 3.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, Herrero genera 2 oros para jugar armas. Si pierde la habilidad es destruido.",
  flavorText:
    "El herrero maneja su ciencia con brillantez; espadas, herraduras y carretas, todo con la nobleza de una vida de trabajo.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [{ kind: "pay-self-gold", amount: 1 }],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1501,
    torSlug: "herrero",
    catalogueName: "herrero",
    unityArtworkId: 625,
  },
} satisfies IMyloCardEntry;
