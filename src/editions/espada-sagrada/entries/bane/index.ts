import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Bane",
    es: "Bane",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "On entry, optionally choose one opposing Gold with an ability and have its controller shuffle it into their Castle.",
  ],
  abilityTextEs:
    "Cuando Bane entra en juego puedes elegir, de tu oponente, un oro con habilidad para que lo baraje en su mazo castillo.",
  flavorText: "La sombra de un hombre ambicioso, el destino de los crueles.",
  behavior: [],
  deferredReason:
    "Requires an ActiveGoldOnly target filter (opposing Gold with an ability), the inverse of BlankGoldOnly.",
  source: {
    recordId: 1388,
    torSlug: "bane",
    catalogueName: "bane",
    unityArtworkId: 512,
  },
} satisfies IMyloCardEntry;
