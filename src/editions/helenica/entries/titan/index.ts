import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Titan",
    es: "Titan",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si no tienes otro Aliado de su misma raza, Titán debe ser destruido.",
  flavorText:
    "Llamado así en honor a sus antepasados, este poderoso titán vivirá para ser la imagen de sus padres.",
  behavior: [],
  deferredReason:
    "Requires continuous state-based self-destruction whenever controller has no other Titan Ally (OtherDestroyed misses banish, bounce, shuffle, and steal departures).",
  source: {
    recordId: 1617,
    torSlug: "titan",
    catalogueName: "titan",
  },
} satisfies IMyloCardEntry;
