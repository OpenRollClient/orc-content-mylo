import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "248",
  name: {
    en: "Iuwlot",
    es: "Iuwlot",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "draw"],
  abilityNotes: [
    "Ra #138. Search your Castle for a Totem costing at most three. Reveal it and add it to your hand, then draw if successful.",
  ],
  abilityTextEs: "Los Tótem no pueden ser afectados por habilidades de cartas oponentes.",
  flavorText:
    "No soy un Sacerdote, no te confundas, yo pretendo traerte algo más oscuro. Ven príncipe persa, entra en mi humilde morada y te mostraré porqué llaman a ésta la tierra eterna.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          revealSelection: 1,
          fromZones: ["Castle"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Totem"],
            maxCost: 3,
          },
        },
        { kind: "draw", amount: 1, dynamicAmount: "selected-count", fromZones: ["Castle"] },
      ],
    },
  ],
  source: {
    recordId: 9235,
    torSlug: "iuwlot",
    catalogueName: "iuwlot",
  },
} satisfies IMyloCardEntry;
