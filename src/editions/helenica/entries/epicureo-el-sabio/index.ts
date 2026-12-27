import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Epicureo el Sabio",
    es: "Epicureo el Sabio",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El siguiente turno que Epicureo, El Sabio entra en juego, tu oponente no puede jugar con su Cementerio ni su Zona de Destierro.",
  flavorText:
    "¿Negar a los sentidos todo aquello que los hace feliz? ¡No cuenten conmigo!.",
  behavior: [],
  deferredReason:
    "UntilNextTurn and NoGraveyardPlay are supported, but NoGraveyardPlay only blocks playing from Graveyard and does not prevent SearchZone/MoveCard interactions with Graveyard or Banished.",
  source: {
    recordId: 1609,
    torSlug: "epicureo-el-sabio",
    catalogueName: "epicureo el sabio",
  },
} satisfies IMyloCardEntry;
