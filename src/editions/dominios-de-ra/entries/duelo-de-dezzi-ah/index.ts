import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Duelo de Dezzi Ah",
    es: "Duelo de Dezzi Ah",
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
    "Ambos jugadores pueden descartar una carta de su Mano a la vez. El jugador que descarte la carta con mayor coste, puede desterrar un Aliado en juego.",
  flavorText:
    "Quien maneje mejor estas espadas será quien decida el futuro del templo. Quien sea derrotado, no conocerá más que el destierro.",
  behavior: [],
  deferredReason:
    "Requires simultaneous optional discards from both players and awarding an Ally banish to the player who discarded the higher cost.",
  source: {
    recordId: 1875,
    torSlug: "duelo-de-dezzi-ah",
    catalogueName: "duelo de dezzi ah",
  },
} satisfies IMyloCardEntry;
