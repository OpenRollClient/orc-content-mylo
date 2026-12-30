import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Hobgoblin",
    es: "Hobgoblin",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["LBPB-05. Give one extra Force to your other Goblin Allies."],
  abilityTextEs:
    "Mientras tengas a Hobglobin en juego, al final de tu turno, debes descartar 1 carta.",
  flavorText:
    "Sus garras desgarrarán tu carne, sus mandíbulas destrozarán tus huesos, la bestia es estúpida y esa es tú única ventaja.",
  rules: {
    auras: [
      { side: "own", kindFlags: ["Ally"], excludeSelf: 1, nameWord: "goblin", forceDelta: 1 },
    ],
  },
  source: {
    recordId: 1451,
    torSlug: "hobglobin",
    catalogueName: "hobglobin",
    unityArtworkId: 575,
  },
} satisfies IMyloCardEntry;
