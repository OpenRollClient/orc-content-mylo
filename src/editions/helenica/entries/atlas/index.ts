import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Atlas",
    es: "Atlas",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 6,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Atlas puede bloquear a más de un Aliado hasta agotar su fuerza. Atlas no puede ser declarado atacante y no puede portar armas.",
  flavorText:
    "El peso del mundo sobre sus hombros, el perfecto castigo para el Titán más poderoso.",
  behavior: [],
  deferredReason: "Assign the blocker's Force across multiple attackers.",
  source: {
    recordId: 1543,
    torSlug: "atlas",
    catalogueName: "atlas",
  },
} satisfies IMyloCardEntry;
