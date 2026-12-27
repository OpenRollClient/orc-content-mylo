import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Karnak",
    es: "Karnak",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Karnak esté en tu Línea de Apoyo, los Aliados en juego que no puedan ser declarados atacantes, no pueden ser afectados por Habilidades de cartas oponentes.",
  flavorText:
    "Toda la fe confluye a ti, la fuerza de los mundos alimenta las hermosas calles de Karnak; lo más sagrado del cielo, en la tierra.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        requiresUnableToAttack: 1,
        protectionFlags: ["ImmuneOpposingEffects"],
      },
    ],
  },
  source: {
    recordId: 1820,
    torSlug: "karnak",
    catalogueName: "karnak",
  },
} satisfies IMyloCardEntry;
