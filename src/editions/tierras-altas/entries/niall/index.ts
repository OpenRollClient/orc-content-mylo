import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "299",
  name: {
    en: "Niall",
    es: "Niall",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Niall no puede ser bloqueado por Aliados de Raza Héroe ni de Raza Sombra.",
  flavorText:
    "El campeón tomaría rehenes a los mismos romanos, sin embargo debió regresar a Irlanda con sus manos vacías. Esas son las reglas de la aventura, nada es seguro.",
  behavior: [],
  deferredReason:
    "Lineage-restricted unblockability against Hero and Shadow Allies only (DSL only supports universal Unblockable).",
  source: {
    recordId: 9156,
    torSlug: "niall",
    catalogueName: "niall",
  },
} satisfies IMyloCardEntry;
