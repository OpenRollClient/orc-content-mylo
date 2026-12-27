import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Antropofagos",
    es: "Antropofagos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado oponente en juego pasa a tu Línea de Defensa y al final del turno debe ser destruido.",
  flavorText:
    "Hijos del destino, se alimentan como animales, depredando a aquellos desafortunados que caen en sus redes.",
  behavior: [],
  deferredReason:
    "Operation.ScheduleSelfDestruction only marks source card (not target), so a resolved Talisman cannot schedule EndTurn destruction on the stolen opposing Ally.",
  source: {
    recordId: 1629,
    torSlug: "antropofagos",
    catalogueName: "antropofagos",
  },
} satisfies IMyloCardEntry;
