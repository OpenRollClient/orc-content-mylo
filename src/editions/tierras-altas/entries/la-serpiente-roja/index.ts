import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "249",
  name: {
    en: "La Serpiente Roja",
    es: "La Serpiente Roja",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras La Serpiente Roja esté en tu Línea de Defensa, los Aliados de cada jugador no pueden salir del juego. Carta Única.",
  flavorText:
    "El señor del averno se ha levantado junto a su hermano, el señor del caos.",
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        condition: {
          kind: "source-in-defense",
        },
        protectionFlags: ["CannotLeavePlay"],
      },
    ],
    flags: ["Unique"],
  },
  behavior: [],
  source: {
    recordId: 9106,
    torSlug: "la_serpiente_roja",
    catalogueName: "la serpiente roja",
  },
} satisfies IMyloCardEntry;
