import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Drake Totem",
    es: "Tótem del Draco",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "LPB4-289. Your Allies with Draco in their name gain 1 Force.",
  ],
  abilityTextEs:
    "Cada vez que bajes un Dragón, puedes buscar una carta de tu cementerio y barajarla con tu mazo castillo.",
  flavorText:
    "Seres únicos elevan sus cantos a dioses que ya parecen dormidos.",
  rules: {
    auras: [
      { side: "own", kindFlags: ["Ally"], nameWord: "draco", forceDelta: 1 },
    ],
  },
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1487,
    torSlug: "totem-del-draco",
    catalogueName: "totem del draco",
    unityArtworkId: 611,
  },
} satisfies IMyloCardEntry;
