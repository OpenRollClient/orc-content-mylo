import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Antioquia",
    es: "Antioquia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Antioquia esté en juego, los jugadores podrán jugar un máximo de 2 aliados por turno.",
  flavorText:
    "Antioquia, la joya de mi esperanza, ¡Tierra Santa te entregaré mi vida!.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        maxPlaysPerTurn: 2,
      },
    ],
  },
  source: {
    recordId: 8788,
    torSlug: "antioquia",
    catalogueName: "antioquia",
  },
} satisfies IMyloCardEntry;
