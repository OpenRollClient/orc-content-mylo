import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "255",
  name: {
    en: "Mafedet",
    es: "Mafedet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Los Aliados en la Línea de Defensa son Indestructibles.",
  flavorText:
    "Soy la reina del veneno y del dolor. A cambio de tu amor, de tu devoción, he de entregarte protección y sanación.",
  behavior: [],
  deferredReason:
    "Requires a zone-scoped aura (Defense Line only, both players) granting Indestructible (IMyloDuelAuraConfig has no zones filter).",
  source: {
    recordId: 9242,
    torSlug: "mafedet",
    catalogueName: "mafedet",
  },
} satisfies IMyloCardEntry;
