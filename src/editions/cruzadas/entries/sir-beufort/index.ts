import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Sir Beufort",
    es: "Sir Beufort",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si juegas a Sir Beufort en tu primer turno, no se podrán generar Oros hasta el final del juego.",
  flavorText:
    "Suya es la misión de encontrar el nombre de Dios, antes de que alguien más lo haga.",
  behavior: [],
  deferredReason:
    "Requires a permanent game-long lock preventing Gold-generation abilities (NoGenerateGold), distinct from RestrictionFlags.NoGold which blocks normal Gold plays from hand.",
  source: {
    recordId: 8757,
    torSlug: "sir_beufort",
    catalogueName: "sir beufort",
  },
} satisfies IMyloCardEntry;
