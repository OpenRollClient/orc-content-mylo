import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Nubia",
    es: "Nubia",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Nubia esté en juego, el límite máximo de cartas en la Mano de los jugadores se reduce en 2. Sólo puedes tener un Nubia en juego.",
  flavorText:
    "Pureza del aire, el azul absoluto del cielo, el verde encantador de las palmeras y la franja cultivada que se alimentaba del Nilo para luchar contra el desierto.",
  rules: {
    auras: [
      {
        side: "any",
        handSizeCap: 6,
      },
    ],
    flags: ["Errante"],
  },
  behavior: [],
  source: {
    recordId: 1819,
    torSlug: "nubia",
    catalogueName: "nubia",
  },
} satisfies IMyloCardEntry;
