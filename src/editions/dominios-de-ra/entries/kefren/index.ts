import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Kefren",
    es: "Kefren",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Kefrén entra en juego, nombra uno de tus Aliados. Ese Aliado no puede salir del juego mientras Kefrén esté en tu Línea de Defensa.",
  flavorText:
    "Viejo monarca, tú legado llegará hasa un futuro tan lejano como el cosmos o el reino de las estrellas. Algunos hombres han sido armados a cambiar lo que entendemos por humanidad.",
  behavior: [],
  deferredReason:
    "Requires a source-bound WhileSourceInPlay CannotLeavePlay link to a dynamically chosen own Ally while Kefren stays in Defense.",
  source: {
    recordId: 1771,
    torSlug: "kefren",
    catalogueName: "kefren",
  },
} satisfies IMyloCardEntry;
