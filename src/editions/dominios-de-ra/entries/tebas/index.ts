import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Tebas",
    es: "Tebas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tebas esté en juego, los aliados de Fuerza 3 o más no puede ser declarados atacantes.",
  flavorText:
    "La ciudad más importante, las calles llamaban la atención de sus habitantes. Pero eran los faraones y los altos sacerdotes quienes realmente respiraban la paz de la ciudad.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        preventAttackFromForce: 3,
      },
    ],
  },
  source: {
    recordId: 1888,
    torSlug: "tebas",
    catalogueName: "tebas",
  },
} satisfies IMyloCardEntry;
