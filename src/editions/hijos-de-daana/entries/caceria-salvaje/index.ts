import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Caceria Salvaje",
    es: "Caceria Salvaje",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sombra sea destruido, juega Cacería Salvaje para buscar una copia de este Aliado en tu Cementerio o Mazo Castillo y ponerlo en juego sin pagar su coste.",
  flavorText: "La naturaleza tiene una forma poderosa de castigar tus pecados.",
  behavior: [],
  deferredReason:
    "Needs MatchTriggerDefinitionId search filter to fetch a copy of the specific destroyed Shadow Ally.",
  source: {
    recordId: 8907,
    torSlug: "caceria_salvaje",
    catalogueName: "caceria salvaje",
  },
} satisfies IMyloCardEntry;
