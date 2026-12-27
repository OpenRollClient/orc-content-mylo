import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "352",
  name: {
    en: "Los Ojos de la Muerte",
    es: "Los Ojos de la Muerte",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela una habilidad que afecte uno de tus Aliados, debes barajar ese Aliado.",
  flavorText:
    "Mira directo a mis ojos pequeño, mira cómo morirás y cómo has de fracasar. Te hago el favor de decirte esto: desaparece, no levantes tu espada, ya has sido derrotado.",
  behavior: [],
  deferredReason:
    "Requires cancelling an opposing ability affecting a specific own Ally and shuffling specifically that affected Ally into Castle.",
  source: {
    recordId: 9339,
    torSlug: "los_ojos_de_la_muerte",
    catalogueName: "los ojos de la muerte",
  },
} satisfies IMyloCardEntry;
