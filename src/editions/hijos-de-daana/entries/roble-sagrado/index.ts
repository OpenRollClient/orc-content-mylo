import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Roble Sagrado",
    es: "Roble Sagrado",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El coste de tus Talismanes se reduce en 1",
  flavorText:
    "El árbol de la sabiduría y la vida, a él le debemos nuestro conocimiento, nuestra magia, nuestra existencia.",
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Talisman"],
        lineage: "none",
        amount: -1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9000,
    torSlug: "roble_sagrado",
    catalogueName: "roble sagrado",
  },
} satisfies IMyloCardEntry;
