import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Europa",
    es: "Europa",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes El Gran Zeus en juego, Europa gana 1 a la fuerza hasta el final del turno.",
  flavorText: "La hermosa hija de Fénix, es seducida por el apasionado Zeus.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "own",
        cardNameKey: "el-gran-zeus",
      },
    },
  ],
  source: {
    recordId: 1593,
    torSlug: "europa",
    catalogueName: "europa",
  },
} satisfies IMyloCardEntry;
