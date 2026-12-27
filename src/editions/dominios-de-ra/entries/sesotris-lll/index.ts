import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Sesotris Lll",
    es: "Sesotris Lll",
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
    "Cuando Sesotris lll entra en juego, baraja un Aliado oponente. Tu oponente puede descartar 2 cartas de su Mano o botar 3 cartas de su Mazo Castillo para anular esta carta.",
  flavorText:
    "Mi fortaleza te la doy a ti, tierra del Ken, tierra de mis ancestros. Soy tuyo para siempre, has de mí, lo que quieras.",
  behavior: [],
  deferredReason:
    "Requires an opponent-chosen two-option punisher prompt (discard 2 or mill 3) to counter Sesotris III before it enters play.",
  source: {
    recordId: 1838,
    torSlug: "sesotris-lll",
    catalogueName: "sesotris lll",
  },
} satisfies IMyloCardEntry;
