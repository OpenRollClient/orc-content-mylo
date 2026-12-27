import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "271",
  name: {
    en: "Caledonia",
    es: "Caledonia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Caledonia esté en juego, el límite máximo de cartas de la Mano de ambos jugadores aumenta en 2.",
  flavorText:
    "La vieja tierra de los pictos, la belleza puede surgir del seno de la violencia.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        handSizeDelta: 2,
      },
    ],
  },
  source: {
    recordId: 9128,
    torSlug: "caledonia",
    catalogueName: "caledonia",
  },
} satisfies IMyloCardEntry;
