import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Bendecir las Armas",
    es: "Bendecir las Armas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula o destruye cualquier carta que afecte Armas en juego.",
  flavorText:
    "Mi poder hará que tus armas siempre den en el blanco; pero si equivocas tu camino y escoges las sombras, no estaré ahí para ti.",
  behavior: [],
  deferredReason:
    "Needs card-scope predicate identifying plays or cards in play that affect Weapons.",
  source: {
    recordId: 8987,
    torSlug: "bendecir_las_armas",
    catalogueName: "bendecir las armas",
  },
} satisfies IMyloCardEntry;
