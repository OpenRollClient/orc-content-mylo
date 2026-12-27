import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Dragon of Light",
    es: "Dragón de Luz",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "If this Dragon is not declared as an attacker, you may shuffle the top 3 cards of your graveyard into your Castle.",
  ],
  abilityTextEs:
    "Si Dragón de Luz no es declarado atacante, puedes tomar las 3 cartas superiores de tu cementerio y barajarlas con tu mazo castillo.",
  flavorText:
    "Desafiando al Gran Wyrm, un dragón a decidido educar en vez de destruir, guiar en vez de ser un tirano, el más noble de los dragones y quizás la única esperanza de paz con los humanos.",
  behavior: [],
  deferredReason:
    "SourceInDefense at EndTurn is supported, but MoveCard from Graveyard cannot restrict selection to strictly the top 3 cards of Graveyard.",
  original: {
    kind: "ally",
    printedKeywords: ["Light"],
  },
  source: {
    recordId: 1295,
    torSlug: "dragon-de-luz",
    catalogueName: "dragon de luz",
    unityArtworkId: 419,
  },
} satisfies IMyloCardEntry;
