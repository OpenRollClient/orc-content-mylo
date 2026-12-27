import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Caballo de Troya",
    es: "Caballo de Troya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca un Aliado en tu Mazo Castillo y ponlo en tu Línea de Defensa sin pagar su coste. Puede atacar el turno que entra en juego, pierde 2 a la fuerza y se considera imbloqueable. En la Fase Final, ese Aliado debe ser desterrado.",
  flavorText:
    "Ingenuos troyanos, vean su ciudad invadida, la astucia vale más que todas sus armas.",
  behavior: [],
  deferredReason:
    "Requires chaining -2 Force, Unblockable, and delayed EndTurn banish specifically onto the Ally selected by SearchZone (selected cards are not bound to follow-up operations).",
  source: {
    recordId: 1558,
    torSlug: "caballo-de-troya",
    catalogueName: "caballo de troya",
  },
} satisfies IMyloCardEntry;
