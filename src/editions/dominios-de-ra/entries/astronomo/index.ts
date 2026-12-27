import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Astronomo",
    es: "Astronomo",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Astrónomo entra en juego,elige uno de los Tótem en tu Línea de Apoyo. Mientras este Tótem y Astrónomo estén en juego, tu oponente juega con su mano descubierta.",
  flavorText:
    "Las personas que están solas en las montañas durante una medianoche clara como ésta casi pueden palpar el movimiento giratorio de la Tierra hacia el este.",
  behavior: [],
  deferredReason:
    "Requires a continuous opponent-plays-with-hand-revealed state linked to both Astronomo and a chosen Totem remaining in play.",
  source: {
    recordId: 1921,
    torSlug: "astronomo",
    catalogueName: "astronomo",
  },
} satisfies IMyloCardEntry;
