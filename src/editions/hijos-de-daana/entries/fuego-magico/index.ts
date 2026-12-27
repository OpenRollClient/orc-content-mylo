import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Fuego Magico",
    es: "Fuego Magico",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos tus Aliados de raza Sombra ganan 1 a la fuerza y son indestructibles hasta la Fase Final.",
  flavorText:
    "El fuego de los Druidas es tan poderoso como una estrella fulgurante.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "shadow",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "shadow",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 8903,
    torSlug: "fuego_magico",
    catalogueName: "fuego magico",
  },
} satisfies IMyloCardEntry;
