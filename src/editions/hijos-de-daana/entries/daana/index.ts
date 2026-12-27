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
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Daana esté en juego, tus Aliados de raza Desafiante y Olímpico no son afectados por Talismanes oponentes. Si tus Aliados de raza Desafiante u Olímpico son destruidos, barájalos en tu Mazo Castillo. Carta única.",
  flavorText:
    "La sacerdotisa, la madre de todos los dioses, guía nuestra pobre alma.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineageFlags: ["Olympian", "Challenger"],
        protectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
            lineageFlags: ["Olympian", "Challenger"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineageFlags: ["Olympian", "Challenger"],
      },
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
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
