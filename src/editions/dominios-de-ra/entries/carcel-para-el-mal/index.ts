import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Carcel para el Mal",
    es: "Carcel para el Mal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula una carta que destruya o destierre uno de tus Aliados.",
  flavorText:
    "Anubis utiliza su poder para encarcelar a los dioses del mal. Ahora le sirven como ayudantes y castigadores.",
  behavior: [],
  deferredReason:
    "Requires filtering CounterPlay strictly to opposing cards that destroy or banish an own Ally.",
  source: {
    recordId: 1862,
    torSlug: "carcel-para-el-mal",
    catalogueName: "carcel para el mal",
  },
} satisfies IMyloCardEntry;
