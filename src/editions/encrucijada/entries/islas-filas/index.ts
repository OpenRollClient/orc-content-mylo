import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "268",
  name: {
    en: "Islas Filas",
    es: "Islas Filas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Única. Sólo se puede robar en la Fase Final.",
  flavorText:
    "Construido en los últimos días de la dinastía Prolemaica, representa a la vieja división entre Nubia y el alto Egipto.",
  behavior: [],
  deferredReason:
    "Requires a NoDraw restriction that exempts End Phase draws while blocking all draws during Regroup, Vigil, and Combat.",
  source: {
    recordId: 9255,
    torSlug: "islas_filas",
    catalogueName: "islas filas",
  },
} satisfies IMyloCardEntry;
