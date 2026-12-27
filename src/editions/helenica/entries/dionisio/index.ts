import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Dionisio",
    es: "Dionisio",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Dionisio se considera un Aliado de raza Héroe, y gana 1 a la fuerza por cada Aliado de raza Olímpico y Héroe que tengas en juego.",
  flavorText:
    "Su carrera de héroe fue premiada con el puesto de Dios y señor de las fiestas.",
  behavior: [],
  rules: {
    alsoLineage: "hero",
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "none",
        lineageFlags: ["Olympian", "Hero"],
      },
    ],
  },
  source: {
    recordId: 1521,
    torSlug: "dionisio",
    catalogueName: "dionisio",
  },
} satisfies IMyloCardEntry;
