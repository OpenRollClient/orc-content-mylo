import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Alas de Horus",
    es: "Alas de Horus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Baraja una carta en juego que no sea Oro.",
  flavorText:
    "Horus nos ha regalado sus alas, hemos de ser dignos para tocar los cielos, y puros para ver el horizonte.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1790,
    torSlug: "alas-de-horus",
    catalogueName: "alas de horus",
  },
} satisfies IMyloCardEntry;
