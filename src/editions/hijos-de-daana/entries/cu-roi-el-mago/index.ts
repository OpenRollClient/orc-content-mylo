import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "176",
  name: {
    en: "Cu Roi el Mago",
    es: "Cu Roi el Mago",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cu Roi, el Mago entra en juego, debes cambiar su raza por una que haya en juego.",
  flavorText: "Una rana, un dragón, una dama de compañía…con este mago jamás estarás seguro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          swapCurrentForce: 1,
          amount: 0,
          duration: "permanent",
          target: { side: "any", area: "single", lineage: "none", flags: ["ExcludeSelf"] },
        },
      ],
    },
  ],
  source: {
    recordId: 9033,
    torSlug: "cu_roi_el_mago",
    catalogueName: "cu roi el mago",
  },
} satisfies IMyloCardEntry;
