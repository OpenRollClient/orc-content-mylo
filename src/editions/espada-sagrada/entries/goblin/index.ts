import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Goblin",
    es: "Goblin",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "If you have 3 Goblins in play, those Goblins are unblockable.",
  ],
  abilityTextEs:
    "Si tienes 3 Goblin en juego, éstos se consideran imbloqueables.",
  flavorText:
    "Enanos verdes, solos dan risa, pero cuando un batallón completo amenaza una ciudad, son mucho más peligrosos que cualquier Dragón.",
  rules: {
    forceModifiers: [
      {
        condition: "self-if-controls-named",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 3,
          side: "own",
          cardNameKey: "goblin",
        },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1450,
    torSlug: "goblin",
    catalogueName: "goblin",
    unityArtworkId: 574,
  },
} satisfies IMyloCardEntry;
