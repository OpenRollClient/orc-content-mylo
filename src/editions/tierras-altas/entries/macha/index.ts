import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "237",
  name: {
    en: "Macha",
    es: "Macha",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras que Macha esté en juego, todos los Aliados en juego pierden sus modificadores de fuerza y son Indestructibles.",
  flavorText:
    "Ella representa la fuerza física, la búsqueda del destino y el placer de la batalla; la pureza del guerrero.",
  behavior: [],
  deferredReason:
    "auras can grant global Indestructible, but there is no continuous aura stripping all force modifiers globally across all Allies.",
  source: {
    recordId: 9094,
    torSlug: "macha",
    catalogueName: "macha",
  },
} satisfies IMyloCardEntry;
