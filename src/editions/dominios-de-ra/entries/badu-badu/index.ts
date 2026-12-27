import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Badu-Badu",
    es: "Badu-Badu",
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
    "Juega Badu-Badu para que uno de tus Aliados gane 4 a la fuerza. En la Fase Final destruye todos tus Aliados en juego.",
  flavorText:
    "Es imposible que algo así pueda existir, pero si es real, mejor mátenlo.",
  behavior: [],
  deferredReason:
    "Requires scheduling a delayed EndTurn trigger from a resolved Talisman to destroy all own Allies in play.",
  source: {
    recordId: 1943,
    torSlug: "badu-badu",
    catalogueName: "badu-badu",
  },
} satisfies IMyloCardEntry;
