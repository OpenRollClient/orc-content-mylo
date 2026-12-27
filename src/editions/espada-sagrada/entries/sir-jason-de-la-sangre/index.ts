import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Sir Jason of the Blood",
    es: "Sir Jason de la Sangre",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Jason can attack on entry if you have a Dragon in play."],
  abilityTextEs:
    "Si tienes algún Dragón en juego, Sir Jason de la Sangre puede atacar cuando entra en juego.",
  flavorText:
    "¿Qué atormenta al señor de las tierras del sur? ¿Qué extraña sombra ha traído de sus viajes?.",
  rules: {
    attackGate: {
      condition: "allow-entry-with-own-lineage",
      lineage: "dragon",
    },
  },
  behavior: [],
  source: {
    recordId: 1435,
    torSlug: "sir-jason-de-la-sangre",
    catalogueName: "sir jason de la sangre",
    unityArtworkId: 559,
  },
} satisfies IMyloCardEntry;
