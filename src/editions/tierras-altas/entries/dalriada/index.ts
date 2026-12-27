import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "268",
  name: {
    en: "Dalriada",
    es: "Dalriada",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Dalriada esté en juego, los Aliados oponentes no tienen Raza.",
  flavorText:
    "Una lágrima se derrama en el rostro de mi señora, nuestro reino ha quedado atrás ahora al sur debemos ir, buscar amigos entre nuestros antiguos enemigos.",
  behavior: [],
  deferredReason:
    "Continuous static aura removing lineage from all opposing Allies while in play (IMyloDuelAuraConfig has no continuous lineage-override field).",
  source: {
    recordId: 9125,
    torSlug: "dalriada",
    catalogueName: "dalriada",
  },
} satisfies IMyloCardEntry;
