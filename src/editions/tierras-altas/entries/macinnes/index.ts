import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "343",
  name: {
    en: "Macinnes",
    es: "Macinnes",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras MacInnes esté en juego, ambos jugadores juegan con su mano descubierta.",
  flavorText: "Aslay es su tierra y el mejor destilado de cebada, su obra.",
  behavior: [],
  deferredReason:
    "Continuous static aura revealing both players Hands while in play (duel view has no continuous open-hand visibility aura).",
  source: {
    recordId: 9200,
    torSlug: "macinnes",
    catalogueName: "macinnes",
  },
} satisfies IMyloCardEntry;
