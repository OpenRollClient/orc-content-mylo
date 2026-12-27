import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "321",
  name: {
    en: "Gran Espada",
    es: "Gran Espada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gran Espada sólo puede ser portada por Aliados únicos. El portador de Gran Espada gana 3 a la fuerza.",
  flavorText:
    "Es una hoja doble, hecha para cortar a jinete y montura, pocos fueron sus usuarias, aún menos quienes se salvaron de su filo.",
  behavior: [],
  deferredReason:
    "Weapon restricted to equip only onto Unique Allies (IMyloDuelEquipGate only supports lineage gating, not card-flag gating).",
  source: {
    recordId: 9178,
    torSlug: "gran_espada",
    catalogueName: "gran espada",
  },
} satisfies IMyloCardEntry;
