import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Resplandecer",
    es: "Resplandecer",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Resplandecer para ver dos cartas de la Mano de tu oponente y descartar 1 carta.",
  flavorText:
    "¿Qué es ese fulgor heroico que te rodea? ¿Qué es ese extraño brillo que cubre tus armas? ¿Serás tú quien ponga fin a estos años de oscuridad?.",
  behavior: [],
  deferredReason:
    "Needs follow-up DiscardCards candidate pool scoped specifically to the 2 cards revealed from opponent Hand.",
  source: {
    recordId: 9051,
    torSlug: "resplandecer",
    catalogueName: "resplandecer",
  },
} satisfies IMyloCardEntry;
