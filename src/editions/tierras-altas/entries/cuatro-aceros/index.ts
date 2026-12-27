import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "264",
  name: {
    en: "Cuatro Aceros",
    es: "Cuatro Aceros",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tienes 4 o más Razas distintas en juego, juega Cuatro Aceros para que tu oponente destruya 4 cartas a su elección.Cuatro Aceros no afecta cartas Oro.",
  flavorText:
    "Gajones, irlandeses, scots y anglos contra un enemigo en común: un tirano en la tierra esmeralda.",
  behavior: [],
  deferredReason:
    "Requires 4+ distinct Ally lineages in play and forces opponent to choose 4 own non-Gold cards to destroy (no distinct-lineage count condition or opponent-chosen multi-destroy).",
  source: {
    recordId: 9121,
    torSlug: "cuatro_aceros",
    catalogueName: "cuatro aceros",
  },
} satisfies IMyloCardEntry;
