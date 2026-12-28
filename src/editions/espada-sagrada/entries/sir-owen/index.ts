import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Sir Owen",
    es: "Sir Owen",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "draw", "banish"],
  abilityNotes: [
    "Include at most one Sir Owen. On entry you may draw three cards, then banish one card of your choice from hand.",
  ],
  abilityTextEs: "Cuando Sir Owen entra en juego, roba 3 cartas y descarta 2.",
  flavorText:
    "El no está interesado en leyendas de caballería, no hay tiempo para esas cosas cuando se tiene una ciudad bajo su cuidado.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "banish",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
      ],
      optional: 1,
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1351,
    torSlug: "sir-owen",
    catalogueName: "sir owen",
    unityArtworkId: 475,
  },
} satisfies IMyloCardEntry;
