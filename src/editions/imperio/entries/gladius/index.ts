import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Gladius",
    es: "Gladius",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Gladius gana 1 a la fuerza. Si hace daño al Mazo Castillo oponente, éste debe destruir a su elección uno de sus Aliados y debe botar 3 cartas.",
  flavorText: "El arma que dominaría tres continentes.",
  behavior: [],
  deferredReason: "Require the opponent to choose an Ally for destruction.",
  source: {
    recordId: 8823,
    torSlug: "gladius",
    catalogueName: "gladius",
  },
} satisfies IMyloCardEntry;
