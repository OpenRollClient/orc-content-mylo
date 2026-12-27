import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Venganza",
    es: "Venganza",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue o active una Habilidad que afecte una de sus cartas, juega Venganza para que tu oponente bote 6 cartas. Carta Única.",
  flavorText:
    "Horus vengará la muerte de su padre, no impora si esto destruye al firmamento o aniquila al paraíso. El mal debe ser detenido y jamás perdonado.",
  behavior: [],
  deferredReason:
    "Requires filtering a CardPlay/AbilityActivation response strictly to opposing plays or abilities affecting one of their own cards.",
  source: {
    recordId: 1796,
    torSlug: "venganza",
    catalogueName: "venganza",
  },
} satisfies IMyloCardEntry;
