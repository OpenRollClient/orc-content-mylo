import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "255",
  name: {
    en: "Mafedet",
    es: "Mafedet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Los Aliados en la Línea de Defensa son Indestructibles.",
  flavorText:
    "Soy la reina del veneno y del dolor. A cambio de tu amor, de tu devoción, he de entregarte protección y sanación.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        zones: ["Defense"],
        cardFlags: ["Indestructible"],
      },
    ],
  },
  source: {
    recordId: 9242,
    torSlug: "mafedet",
    catalogueName: "mafedet",
  },
} satisfies IMyloCardEntry;
