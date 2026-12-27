import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "178",
  name: {
    en: "Imps",
    es: "Duendes",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 0,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["discard"],
  abilityNotes: ["On entry, discard 1."],
  abilityTextEs: "Cuando Duendes entre en juego, debes descartar 1 carta.",
  flavorText:
    "Sonríe como un loco bajo el sol, duendes viejos como la tierra, disfrutan de sus boberías como niños pequeños.",
  behavior: [
    {
      trigger: "enter",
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
    recordId: 1454,
    torSlug: "duendes",
    catalogueName: "duendes",
    unityArtworkId: 578,
  },
} satisfies IMyloCardEntry;
