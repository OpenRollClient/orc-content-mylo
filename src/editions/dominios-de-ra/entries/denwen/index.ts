import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Denwen",
    es: "Denwen",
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
    "Juega Denwen para que tus aliados no puedan salir del juego hasta la Fase Final.",
  flavorText:
    "La feroz serpiente caníbal, acabará con los dioses si no se le detiene. Sumergir al mundo en sombras es algo sencillo, cuando se tiene el poder.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["CannotLeavePlay"],
        },
      ],
    },
  ],
  source: {
    recordId: 1802,
    torSlug: "denwen",
    catalogueName: "denwen",
  },
} satisfies IMyloCardEntry;
