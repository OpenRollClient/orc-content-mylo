import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Merodeador",
    es: "Merodeador",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Merodeador es destruido, puedes barajar tantas cartas de tu Cementerio en tu Mazo Castillo como fuerza tenga Merodeador.",
  flavorText:
    "Las criaturas que asaltan los mágicos caminos que unen a los mundos, nada escapará de sus fauces.",
  behavior: [],
  deferredReason:
    "DynamicAmount.DestroyedForce is supported, but MoveCard clamps maxCount with Math.max(1, dynamicAmount) which would shuffle 1 card when 0-Force Merodeador dies.",
  source: {
    recordId: 8951,
    torSlug: "merodeador",
    catalogueName: "merodeador",
  },
} satisfies IMyloCardEntry;
