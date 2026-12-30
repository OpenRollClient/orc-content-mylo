import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "La Vision",
    es: "La Vision",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "look-or-reveal", "search"],
  abilityNotes: ["Ra Anniversary. One Gold, uncounterable, take one of four and shuffle the rest."],
  abilityTextEs:
    "Mira las cuatro primeras cartas de tu Mazo Castillo y pon una de esas cartas en tu Mano, luego baraja tu Mazo Castillo.",
  flavorText:
    "Si las visiones llegan a ti, no puedes detenerlas. Es la palabra de Ra, el destino que habla. Ahora eres un simple guía entre los mortales.",
  rules: { protectionFlags: ["CannotBeCountered"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 4,
          minCount: 1,
          maxCount: 1,
          matchZone: "hand",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1865,
    torSlug: "la-vision",
    catalogueName: "la vision",
  },
} satisfies IMyloCardEntry;
