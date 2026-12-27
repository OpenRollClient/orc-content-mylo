import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Bahiti",
    es: "Bahiti",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia,sólo una vez por turno, puedes descartar una carta para buscar una carta del mismo tipo en tu Mazo Castillo o Cementerio y ponerla en tu Mano.",
  flavorText:
    "Sí, mi nombre significa dinero. Pero no he de darte nada, viajero. El templo de Bastet no atiende mendigos, aunque puedo ofrecer un millón de otras cosas, si tienes algo que dar a cambio.",
  behavior: [],
  deferredReason:
    "Requires coupling the dynamically discarded card kind as an activation cost to the subsequent Castle/Graveyard search filter.",
  source: {
    recordId: 1777,
    torSlug: "bahiti",
    catalogueName: "bahiti",
  },
} satisfies IMyloCardEntry;
