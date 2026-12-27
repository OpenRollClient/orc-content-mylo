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
  behavior: [],
  deferredReason:
    "Needs ChooseLineage filtered to lineages currently present in play rather than all 12 races.",
  source: {
    recordId: 9033,
    torSlug: "cu_roi_el_mago",
    catalogueName: "cu roi el mago",
  },
} satisfies IMyloCardEntry;
