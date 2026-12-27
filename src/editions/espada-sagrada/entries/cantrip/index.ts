import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Cantrip",
    es: "Cantrip",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: ["Draw 1."],
  abilityTextEs: "Roba 1 carta.",
  flavorText:
    "Comienza con mover los objetos, siguen con fuegos pirotécnicos y termina con un maestro furioso.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 1465,
    torSlug: "cantrip",
    catalogueName: "cantrip",
    unityArtworkId: 589,
  },
} satisfies IMyloCardEntry;
