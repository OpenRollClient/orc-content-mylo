import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Lord Fergus MacLoud",
    es: "Lord Fergus MacLoud",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "discard"],
  abilityNotes: ["Fergus can attack only if you discard 3."],
  abilityTextEs: "Sólo puede atacar si descartas 3.",
  flavorText:
    "A jurado llevar justicia a las tierras altas, la sobrevivencia su gente depende de que encuentre aliados para combatir a sus enemigos.",
  rules: {
    attackCosts: [
      {
        kind: "discard-hand",
        amount: 3,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1355,
    torSlug: "lord-fergus-macloud",
    catalogueName: "lord fergus macloud",
    unityArtworkId: 479,
  },
} satisfies IMyloCardEntry;
