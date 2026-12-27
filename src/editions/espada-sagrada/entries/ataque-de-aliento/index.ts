import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Breath Attack",
    es: "Ataque de Aliento",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [
    "Respond to damage resolution by dealing the opponent damage equal to the damage your Castle received.",
  ],
  abilityTextEs:
    "En respuesta a resolver el daño, juega Ataque de Aliento para que tu oponente reciba el mismo daño hecho a tu mazo castillo.",
  flavorText:
    "Los rivales se miraron un rato, luego uno de ellos expelió un haz de luz, tan intenso que quemó mis ojos, luego, ya no quedaba nada.",
  rules: {
    flags: ["BattleOnly", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "reflect-damage",
          amount: 0,
          duration: "combat",
        },
      ],
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 1331,
    torSlug: "ataque-de-aliento",
    catalogueName: "ataque de aliento",
    unityArtworkId: 455,
  },
} satisfies IMyloCardEntry;
