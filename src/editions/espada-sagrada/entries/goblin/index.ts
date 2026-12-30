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
  abilityFamilies: ["attack-or-block", "search", "move-or-reorder"],
  abilityNotes: [
    "Optionally find a Goblin card. This Ally is unblockable while you control at least three Goblin cards.",
  ],
  abilityTextEs: "Si tienes 3 Goblin en juego, éstos se consideran imbloqueables.",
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
          nameWord: "goblin",
        },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            nameWord: "goblin",
            zones: ["Castle"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1450,
    torSlug: "goblin",
    catalogueName: "goblin",
    unityArtworkId: 574,
  },
} satisfies IMyloCardEntry;
