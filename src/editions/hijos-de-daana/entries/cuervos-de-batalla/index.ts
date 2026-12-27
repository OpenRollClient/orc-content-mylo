import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Cuervos de Batalla",
    es: "Cuervos de Batalla",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase Final, juega Cuervos de Batalla para desterrar todos los Aliados que hayan sido destruidos.",
  flavorText:
    "Morrigan deja volar a sus aves, carroñeras que devoran a quienes caen en batalla.",
  behavior: [],
  deferredReason:
    "Needs End-Phase play window and per-turn tracking of Allies destroyed during the current turn.",
  source: {
    recordId: 8989,
    torSlug: "cuervos_de_batalla",
    catalogueName: "cuervos de batalla",
  },
} satisfies IMyloCardEntry;
