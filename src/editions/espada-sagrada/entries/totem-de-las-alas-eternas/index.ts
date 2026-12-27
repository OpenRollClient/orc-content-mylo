import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "210",
  name: {
    en: "Totem of Eternal Wings",
    es: "Tótem de las Alas Eternas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "While this Totem is in play, your unblockable Allies gain 1 Force.",
  ],
  abilityTextEs:
    "Mientras Tótem de las Alas Eternas esté en juego, tus Aliados imbloqueables ganan + 1 a la fuerza.",
  flavorText:
    "Gotas de lluvia alteran el silencio y crean la nostalgia de la voz dormida, como eco de la eternidad.",
  rules: {
    forceModifiers: [
      {
        condition: "own-unblockable",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1486,
    torSlug: "totem-de-las-alas-eternas",
    catalogueName: "totem de las alas eternas",
    unityArtworkId: 610,
  },
} satisfies IMyloCardEntry;
