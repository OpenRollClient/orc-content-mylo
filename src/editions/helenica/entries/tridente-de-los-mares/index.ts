import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Tridente de los Mares",
    es: "Tridente de los Mares",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El Tridente de los Mares sólo puede ser portado por Poseidón. Gana 4 a la fuerza.",
  flavorText: "El cetro de Poseidon, ganado a los antiguos espíritus del mar.",
  behavior: [],
  deferredReason:
    "IMyloDuelEquipGate only filters by lineage and has no cardNameKey to restrict equipping specifically to Poseidon.",
  source: {
    recordId: 1572,
    torSlug: "tridente-de-los-mares",
    catalogueName: "tridente de los mares",
  },
} satisfies IMyloCardEntry;
