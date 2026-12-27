import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Infante",
    es: "Infante",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en tu Fase de Vigilia tienes 3 Infante en juego, ganan + 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Los infantes desembarcarán en las costas de Egipto, desde ahí buscarán una ruta hasta Tierra Santa.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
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
        count: 3,
        side: "own",
        cardNameKey: "infante",
      },
    },
  ],
  source: {
    recordId: 8780,
    torSlug: "infante",
    catalogueName: "infante",
  },
} satisfies IMyloCardEntry;
