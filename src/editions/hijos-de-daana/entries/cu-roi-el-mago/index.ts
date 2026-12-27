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
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cu Roi, el Mago entra en juego, debes cambiar su raza por una que haya en juego.",
  flavorText:
    "Una rana, un dragón, una dama de compañía…con este mago jamás estarás seguro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-lineage",
          presentLineages: 1,
        },
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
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
