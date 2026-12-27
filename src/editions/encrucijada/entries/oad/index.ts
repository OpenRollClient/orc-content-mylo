import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "331",
  name: {
    en: "Oad",
    es: "Oad",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno y si tienes 6 o más Oros en juego, puedes barajar 2 cartas.",
  flavorText:
    "Soy hija del camino, por dinero puedo curar tu dolor, pero quien me quisiera amarrar ha de ganarse mi corazón, luego tendrá mis poderes.",
  behavior: [
    {
      trigger: "activate",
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
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 2,
          maxCount: 2,
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "min-zone-count",
        count: 6,
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9318,
    torSlug: "oad",
    catalogueName: "oad",
  },
} satisfies IMyloCardEntry;
