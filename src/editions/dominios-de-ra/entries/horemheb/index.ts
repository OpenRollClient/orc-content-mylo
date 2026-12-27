import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Horemheb",
    es: "Horemheb",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, debes destruir uno de tus Aliados. Si Horemheb hace daño al Mazo Castillo oponente, éste debe destruir una de sus cartas que no sea Oro.",
  flavorText:
    "El poderoso general no tendrá compasión con sus enemigos, extranjeros, egipcios... Ni siquiera hermanos.",
  behavior: [],
  deferredReason:
    "Requires a mandatory own-Ally sacrifice every Vigil plus opponent-chosen sacrifice of a non-Gold on SelfDealsCastleDamage.",
  source: {
    recordId: 1841,
    torSlug: "horemheb",
    catalogueName: "horemheb",
  },
} satisfies IMyloCardEntry;
