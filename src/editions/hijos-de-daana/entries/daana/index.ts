import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Daana",
    es: "Daana",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 1,
  force: 1,
  printedKeywords: ["Unique"],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Daana Anniversary. Other friendly Challengers resist enemy Talismans and return to the Castle on destruction.",
  ],
  abilityTextEs:
    "Mientras Daana esté en juego, tus Aliados de raza Desafiante y Olímpico no son afectados por Talismanes oponentes. Si tus Aliados de raza Desafiante u Olímpico son destruidos, barájalos en tu Mazo Castillo. Carta única.",
  flavorText: "La sacerdotisa, la madre de todos los dioses, guía nuestra pobre alma.",
  rules: {
    flags: ["Unique"],
    auras: [
      {
        side: "own",
        excludeSelf: 1,
        kindFlags: ["Ally"],
        lineageFlags: ["Challenger"],
        protectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
  },
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineageFlags: ["Challenger"],
        excludeSelf: 1,
      },
      operations: [
        {
          kind: "move-card",
          amount: 1,
          binding: "event-card",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8858,
    torSlug: "daana",
    catalogueName: "daana",
  },
} satisfies IMyloCardEntry;
