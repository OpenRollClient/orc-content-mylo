import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Spy Dragon",
    es: "Dragón Espía",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [
    "When this Dragon damages the opposing Castle, optionally look at that opponent's hand.",
  ],
  abilityTextEs:
    "Si Dragón Espía hace daño al mazo castillo oponente, puedes ver su mano.",
  flavorText:
    "En las sombras, como un fantasma, él espera una señal, un suspiro…algo que llevarle a sus amos.",
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1365,
    torSlug: "dragon-espia",
    catalogueName: "dragon espia",
    unityArtworkId: 489,
  },
} satisfies IMyloCardEntry;
