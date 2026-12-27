import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "219",
  name: {
    en: "Mastabas",
    es: "Mastabas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Mastabas esté en juego, los Aliados Imbloqueables en Línea de Ataque tienen fuerza 0.",
  flavorText:
    "Las primeras honras a Anubis llegaron por la noche, en silencio, como un beso fantasma, en una luna fría, firme en el cielo.",
  behavior: [],
  deferredReason:
    "Requires a static SetForce-to-0 aura filtered specifically to Unblockable Allies in the Attack line.",
  source: {
    recordId: 1967,
    torSlug: "mastabas",
    catalogueName: "mastabas",
  },
} satisfies IMyloCardEntry;
