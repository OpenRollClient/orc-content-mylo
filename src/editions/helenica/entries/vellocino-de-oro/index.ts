import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Vellocino de Oro",
    es: "Vellocino de Oro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a bajar un Aliado, juega a Vellocino de Oro para que pueda atacar en el turno que entra en juego. Al final del turno, roba 1 carta extra.",
  flavorText:
    "Su búsqueda llevará a los jóvenes Argonautas a correr inmensoso peligros.",
  behavior: [],
  deferredReason:
    "Schedule an extra end-of-turn draw after a Talisman resolves.",
  source: {
    recordId: 1564,
    torSlug: "vellocino-de-oro",
    catalogueName: "vellocino de oro",
  },
} satisfies IMyloCardEntry;
