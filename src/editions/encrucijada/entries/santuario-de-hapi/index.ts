import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "315",
  name: {
    en: "Santuario de Hapi",
    es: "Santuario de Hapi",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo puedes tener un Santuario de Hapi en juego. El coste de las Armas se reduce en 1.",
  flavorText:
    "Las ofrendas eran traidas de todo Egipto, sólo los egoístas y tacaños de espíritu hubiesen dejado de hacer su donación.",
  rules: {
    costModifiers: [
      {
        side: "any",
        kindFlags: ["Weapon"],
        lineage: "none",
        amount: -1,
        minCost: 0,
      },
    ],
    flags: ["Errante"],
  },
  behavior: [],
  source: {
    recordId: 9302,
    torSlug: "santuario_de_hapi",
    catalogueName: "santuario de hapi",
  },
} satisfies IMyloCardEntry;
