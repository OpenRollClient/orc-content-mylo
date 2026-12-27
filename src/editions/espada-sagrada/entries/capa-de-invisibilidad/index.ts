import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Cloak of Invisibility",
    es: "Capa de Invisibilidad",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Respond when the opponent plays a card by shuffling it into their Castle.",
    "Exclude Gold.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente baje una carta, ésta es barajada en su mazo castillo. Esta habilidad no afecta a los oros.",
  flavorText:
    '"¿Invisibilidad? Eso es imposible". Últimas palabras de muchos generales incrédulos.',
  behavior: [],
  deferredReason:
    "Requires redirecting the pending non-Gold card in a CardPlay response directly into shuffled Castle instead of Graveyard.",
  source: {
    recordId: 1328,
    torSlug: "capa-de-invisibilidad",
    catalogueName: "capa de invisibilidad",
    unityArtworkId: 452,
  },
} satisfies IMyloCardEntry;
