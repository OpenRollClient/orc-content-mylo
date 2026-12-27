import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Sir Hector",
    es: "Sir Héctor",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["discard"],
  abilityNotes: ["On entry, the opponent discards 1."],
  abilityTextEs: "Cuando Sir Héctor entra en juego, tu oponente descarta 1.",
  flavorText:
    "Desde la torre de su castillo puede ver al enemigo, la vida de un caballero debe ser breve y hermosa.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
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
    recordId: 1361,
    torSlug: "sir-hector",
    catalogueName: "sir hector",
    unityArtworkId: 485,
  },
} satisfies IMyloCardEntry;
