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
  abilityFamilies: ["generate-resource", "destroy"],
  abilityNotes: [
    "During your vigil, generate 2 Gold restricted to playing Weapons.",
    "Destroy the Smith if it loses that ability.",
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
      optional: 1,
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
