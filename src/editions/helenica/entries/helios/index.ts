import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Helios",
    es: "Helios",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Helios esté en juego, tus Aliados de raza Olímpico ganan 2 a la fuerza y no pueden ser afectados por Talismánes oponentes.",
  flavorText: "Dios Sol, Señor de la Fuerza Vital, amo de un nuevo destino.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 2,
        lineage: "olympian",
        grantedProtectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
  },
  source: {
    recordId: 1514,
    torSlug: "helios",
    catalogueName: "helios",
  },
} satisfies IMyloCardEntry;
