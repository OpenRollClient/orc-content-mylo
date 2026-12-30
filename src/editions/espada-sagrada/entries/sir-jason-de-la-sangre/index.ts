import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Sir Jason of the Blood",
    es: "Sir Jason de la Sangre",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "draw"],
  abilityNotes: ["Attack on entry. May draw one on destruction."],
  abilityTextEs:
    "Si tienes algún Dragón en juego, Sir Jason de la Sangre puede atacar cuando entra en juego.",
  flavorText:
    "¿Qué atormenta al señor de las tierras del sur? ¿Qué extraña sombra ha traído de sus viajes?.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    { trigger: "destroyed", goldCost: 0, optional: 1, operations: [{ kind: "draw", amount: 1 }] },
  ],
  source: {
    recordId: 1435,
    torSlug: "sir-jason-de-la-sangre",
    catalogueName: "sir jason de la sangre",
    unityArtworkId: 559,
  },
} satisfies IMyloCardEntry;
