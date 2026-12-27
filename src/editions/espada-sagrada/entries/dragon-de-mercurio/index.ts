import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Mercury Dragon",
    es: "Dragón de Mercurio",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "During the Talisman war, gain 1 Force for every Dragon in your graveyard.",
    "The source gives no separate duration.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, gana + 1 a la fuerza por cada Dragón que esté en tu cementerio.",
  flavorText:
    "Una criatura curiosa gusta de aparentar ser humano, intervenir en sus artes…incluso vivir en su corte.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-zone-card",
        amount: 1,
        lineage: "dragon",
        zones: ["Graveyard"],
        kindFlags: ["Ally"],
        conditionGate: {
          kind: "during-combat",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1370,
    torSlug: "dragon-de-mercurio",
    catalogueName: "dragon de mercurio",
    unityArtworkId: 494,
  },
} satisfies IMyloCardEntry;
