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
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["draw", "discard"],
  abilityNotes: ["On entry, draw 3 and then discard 2."],
  abilityTextEs: "Cuando Sir Owen entra en juego, roba 3 cartas y descarta 2.",
  flavorText:
    "El no está interesado en leyendas de caballería, no hay tiempo para esas cosas cuando se tiene una ciudad bajo su cuidado.",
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
          kind: "discard-cards",
          amount: 2,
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
    recordId: 1351,
    torSlug: "sir-owen",
    catalogueName: "sir owen",
    unityArtworkId: 475,
  },
} satisfies IMyloCardEntry;
