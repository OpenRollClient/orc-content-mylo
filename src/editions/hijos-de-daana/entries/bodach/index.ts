import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Bodach",
    es: "Bodach",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Bodach sólo puede entrar en juego si tienes 5 Oros en juego.",
  flavorText:
    "¿feo? ¿Dices que soy feo? Feo es lo que te voy a hacer si no me alimentas cada noche, y me das todo el oro que tengas en tu casa.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "min-zone-count",
        count: 5,
        lineage: "none",
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9021,
    torSlug: "bodach",
    catalogueName: "bodach",
  },
} satisfies IMyloCardEntry;
