import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Gran Guardian",
    es: "Gran Guardian",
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
    "En respuesta a que tu oponente juegue una carta que haga que uno de tus Aliados salga del juego, juega Gran Guardián para anular esa carta. Busca en el Mazo Castillo oponente todas las copias de esa carta y ponlas en el Cementerio.",
  flavorText:
    "Nadie te tocará Gran Ra, no mientras siga de pie, frente al gran puente. Ni los dioses pueden pasarme por encima.",
  behavior: [],
  deferredReason:
    "Requires filtering CounterPlay to cards that make an own Ally leave play plus searching opposing Castle for all copies matching that card.",
  source: {
    recordId: 1799,
    torSlug: "gran-guardian",
    catalogueName: "gran guardian",
  },
} satisfies IMyloCardEntry;
