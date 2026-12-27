import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Galatas",
    es: "Galatas",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Gálatas es destruido, puedes barajar 2 Oros de tu Cementerio en tu Mazo Castillo",
  flavorText:
    "Mercenarios, aventureros y forjadores de horizonte: en sus ojos podrás ver miles de historias, y un millón de proezas.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8963,
    torSlug: "galatas",
    catalogueName: "galatas",
  },
} satisfies IMyloCardEntry;
