import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Apophis",
    es: "Apophis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Apophis esté en juego, todos los demás Aliados en juego pierden su Habilidad. Cada vez que tu oponente juegue una carta que no sea un Oro, debe botar 3 cartas de su Mazo Castillo. Carta Única.",
  flavorText:
    "Sí, no te equivocas, soy la decadencia, la putrefacción de este mundo. Si yo quisiera, mi aliento aniquilaría este pequeño planeta. ¿Crees que podrás detenerme?.",
  behavior: [],
  deferredReason:
    "Requires a continuous while-in-play ability-suppression aura suppressing future Allies before their Enter triggers resolve.",
  source: {
    recordId: 1753,
    torSlug: "apophis",
    catalogueName: "apophis",
  },
} satisfies IMyloCardEntry;
