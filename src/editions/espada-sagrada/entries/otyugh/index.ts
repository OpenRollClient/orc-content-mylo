import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Otyugh",
    es: "Otyugh",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Gain 1 Force for each Ally you have in play."],
  abilityTextEs:
    "Por cada Aliado que tengas en juego, Otyugh gana + 1 a la fuerza.",
  flavorText:
    "Carroñeros impacientes, esperan en los laberintos y catacumbas, vigilantes de los tesoros de sus mágicos amos.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1460,
    torSlug: "otyugh",
    catalogueName: "otyugh",
    unityArtworkId: 584,
  },
} satisfies IMyloCardEntry;
