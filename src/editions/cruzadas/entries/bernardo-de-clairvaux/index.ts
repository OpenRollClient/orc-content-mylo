import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Bernardo de Clairvaux",
    es: "Bernardo de Clairvaux",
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
    "En Guerra de Talismanes puedes desterrar a Bernardo de Clairvaux para robar 2 cartas.",
  flavorText:
    "Por amor a Dios, cabalgaré derecho al infierno y los demonios correrán junto a mí.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Defense", "Attack"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 8745,
    torSlug: "bernardo_de_clairvaux",
    catalogueName: "bernardo de clairvaux",
  },
} satisfies IMyloCardEntry;
