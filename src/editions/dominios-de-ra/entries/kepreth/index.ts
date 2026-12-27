import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Kepreth",
    es: "Kepreth",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Kepreth. En respuesta a que Kepreth sea destruido, puedes nombrar 2 cartas para que tu oponente no pueda jugarlas en el próximo turno. Esta carta no afecta Oros.",
  flavorText:
    "Un dios que renace, y como tal, una deidad presente sobre los muros de las tumbas, en analogía con el renacimiento del difunto en el Más Allá.",
  behavior: [],
  deferredReason:
    "Requires naming 2 arbitrary non-Gold cards on Destroyed so the opponent cannot play those named cards during the next turn.",
  source: {
    recordId: 1826,
    torSlug: "kepreth",
    catalogueName: "kepreth",
  },
} satisfies IMyloCardEntry;
