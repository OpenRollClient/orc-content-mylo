import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Nixx",
    es: "Nixx",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: ["While carrying a Weapon, Nixx gains 2 Force."],
  abilityTextEs: "Cuando Nixx porta un arma, gana + 2 a la fuerza.",
  flavorText:
    "Un Nixx furioso podría maldecirte con orejas de burro, un Nixx feliz puede regalarte la felicidad.",
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1384,
    torSlug: "nixx",
    catalogueName: "nixx",
    unityArtworkId: 508,
  },
} satisfies IMyloCardEntry;
