import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Averix el Sabio",
    es: "Averix el Sabio",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Averix el Sabio esté en juego, tu oponente no puede activar efectos que duren hasta el Final del Turno o hasta la Fase Final.",
  flavorText:
    "Un hombre se opondrá a César, ¿será un héroe o un loco? Será un druida.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "opposing",
        blockTurnActivations: 1,
      },
    ],
  },
  source: {
    recordId: 8897,
    torSlug: "averix_el_sabio",
    catalogueName: "averix el sabio",
  },
} satisfies IMyloCardEntry;
