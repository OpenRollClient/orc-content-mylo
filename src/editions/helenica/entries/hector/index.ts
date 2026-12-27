import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Hector",
    es: "Hector",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Héctor gana 1 a la fuerza por cada Aliado de raza Héroe que tengas en juego. Y si Aquiles está en juego, no puede recibir modificadores de fuerza.",
  flavorText:
    "El héroe troyano tenía el valor de mil hombres, pero esto no sería suficiente para detener al poderoso Aquiles.",
  behavior: [],
  deferredReason:
    "Prevent external Force modifiers while the continuous condition holds.",
  source: {
    recordId: 1607,
    torSlug: "hector",
    catalogueName: "hector",
  },
} satisfies IMyloCardEntry;
