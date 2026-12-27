import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "317",
  name: {
    en: "Jardin Sagrado",
    es: "Jardin Sagrado",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En vez de robar una carta, puedes desterrar 4 cartas de tu Cementerio para tomar una carta de tu Cementerio y ponerla en tu Mano.",
  flavorText:
    "Los templos del antiguo Egipto tenían hermosos jardínes, donde podías encontrar las más hermosas especies botánicas.",
  behavior: [],
  deferredReason:
    "Requires a draw-replacement effect allowing banishing 4 Graveyard cards to recur 1 Graveyard card to Hand instead of drawing.",
  source: {
    recordId: 9304,
    torSlug: "jardin_sagrado",
    catalogueName: "jardin sagrado",
  },
} satisfies IMyloCardEntry;
