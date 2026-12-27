import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Banshee",
    es: "Banshee",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "On entry, optionally choose an opposing Ally.",
    "It cannot attack while Banshee remains in play.",
  ],
  abilityTextEs:
    "Cuando entra en juego, puedes elegir un Aliado oponente para que no pueda atacar mientras Banshee esté en juego.",
  flavorText:
    "Debes temerle a ese canto que congela las venas, bella fantasma de los bosques, puede tomar tu alma, luego tomara tu piel.",
  behavior: [],
  deferredReason:
    "Operation.GrantFlags does not track source-bound Duration.WhileSourceInPlay links to hold CannotAttack while Banshee remains in play.",
  source: {
    recordId: 1381,
    torSlug: "banshee",
    catalogueName: "banshee",
    unityArtworkId: 505,
  },
} satisfies IMyloCardEntry;
