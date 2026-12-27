import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Pictish Knights",
    es: "Caballeros Pictos",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "These Knights can attack only if the opponent has a Knight in play.",
  ],
  abilityTextEs:
    "Sólo puede atacar, si tu oponente tiene algún Caballero en juego.",
  flavorText:
    "Su código de caballería les ordena defender a los suyos, pero han escogido el camino de la ambición y la codicia.",
  rules: {
    attackGate: {
      condition: "require-opposing-lineage",
      lineage: "knight",
    },
  },
  behavior: [],
  source: {
    recordId: 1447,
    torSlug: "caballeros-pictos",
    catalogueName: "caballeros pictos",
    unityArtworkId: 571,
  },
} satisfies IMyloCardEntry;
