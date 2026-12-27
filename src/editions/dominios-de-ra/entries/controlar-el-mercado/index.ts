import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "129",
  name: {
    en: "Controlar el Mercado",
    es: "Controlar el Mercado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tu oponente bota dos cartas por cada Oro que tenga en juego, este daño se reduce en dos por cada Oro que tu tengas en juego.",
  flavorText:
    "Quien controla el mar lo controla todo, nosotros no tenemos tanto poder, pero si ponemos impuestos en cada puerto, aunque sean enemigos, seremos los suficientemente poderosos como para proteger a nuestra gente.",
  behavior: [],
  deferredReason:
    "Requires dynamic opponent mill equal to max(0, 2 * opposingGoldsInPlay - 2 * ownGoldsInPlay).",
  source: {
    recordId: 1877,
    torSlug: "controlar-el-mercado",
    catalogueName: "controlar el mercado",
  },
} satisfies IMyloCardEntry;
