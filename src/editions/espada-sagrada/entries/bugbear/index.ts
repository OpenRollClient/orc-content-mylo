import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "202",
  name: {
    en: "Bugbear",
    es: "Bugbear",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["discard", "mill"],
  abilityNotes: [
    "During your vigil, discard 1 random card from the opponent's hand.",
    "Mill their Castle by that card's Gold cost.",
  ],
  abilityTextEs:
    "En tu fase de vigilia: descarta 1 carta de la mano de tu oponente al azar, para que bote de su mazo castillo tantas cartas como coste de oro tenga la carta descartada.",
  flavorText: "En la noche tus miedos más crueles se harán realidad.",
  behavior: [],
  deferredReason:
    "Requires capturing the randomly discarded opposing card Gold cost to feed the follow-up MillOpponent.",
  source: {
    recordId: 1478,
    torSlug: "bugbear",
    catalogueName: "bugbear",
    unityArtworkId: 602,
  },
} satisfies IMyloCardEntry;
