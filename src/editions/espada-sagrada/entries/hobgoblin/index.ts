import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Hobgoblin",
    es: "Hobgoblin",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["discard"],
  abilityNotes: ["At your turn end, discard 1 while Hobgoblin is in play."],
  abilityTextEs:
    "Mientras tengas a Hobglobin en juego, al final de tu turno, debes descartar 1 carta.",
  flavorText:
    "Sus garras desgarrarán tu carne, sus mandíbulas destrozarán tus huesos, la bestia es estúpida y esa es tú única ventaja.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1451,
    torSlug: "hobglobin",
    catalogueName: "hobglobin",
    unityArtworkId: 575,
  },
} satisfies IMyloCardEntry;
