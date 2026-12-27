import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Criaturas del Caos",
    es: "Criaturas del Caos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, tu oponente puede pagar el coste de Criaturas del Caos y ponerlo en su Línea de Defensa. Se considera uno de sus Aliados hasta salir del juego.",
  flavorText:
    "¿Quién domina a estos seres imposibles? ¿Quién aprovecha su poder?.",
  behavior: [],
  deferredReason:
    "Allow an opponent to pay for and activate a permanent you control.",
  source: {
    recordId: 8819,
    torSlug: "criaturas_del_caos",
    catalogueName: "criaturas del caos",
  },
} satisfies IMyloCardEntry;
