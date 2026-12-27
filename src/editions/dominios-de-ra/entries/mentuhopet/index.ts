import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Mentuhopet",
    es: "Mentuhopet",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Mentuhopet entra en juego, puedes pagar 2 Oros para buscar una carta de Aliado de coste 2 o menos en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Expulsó a los beduinos de su territorio, fundó en Tebas la capital, un hombre debe fundar su propio suelo, llamar a sus propios dioses y beber de su propio río.",
  behavior: [],
  deferredReason:
    "Requires an optional paid 2-Gold cost resolved inside an Enter trigger rather than upfront mandatory play cost.",
  source: {
    recordId: 1840,
    torSlug: "mentuhopet",
    catalogueName: "mentuhopet",
  },
} satisfies IMyloCardEntry;
