import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Akenathon",
    es: "Akenathon",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Akenathon esté en juego, tus demás Aliados no pueden ser afectados por Habilidades de cartas Oponentes. Carta Única.",
  flavorText:
    "El Ken rebelde quiso quitarle el poder a los sacerdotes, y construir una nueva religión. Sólo la historia la daría el beneficio del recuerdo.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        excludeSelf: 1,
        protectionFlags: ["ImmuneOpposingEffects"],
      },
    ],
    flags: ["Unique"],
  },
  behavior: [],
  source: {
    recordId: 1763,
    torSlug: "akenathon",
    catalogueName: "akenathon",
  },
} satisfies IMyloCardEntry;
