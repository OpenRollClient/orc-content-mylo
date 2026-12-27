import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Judgment of God",
    es: "El Juicio de Dios",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Each player selects and destroys 2 of their cards in play.",
    "Exclude Gold.",
  ],
  abilityTextEs:
    "Cada jugador destruye, a su elección, 2 cartas que tenga en juego. El Juicio de Dios no afecta oros.",
  flavorText:
    "Sólo uno ganará, sólo uno vivirá, será aquel que tenga la verdad ante los ojos del creador.",
  behavior: [],
  deferredReason:
    "Requires each player independently and interactively choosing 2 of their own non-Gold permanents to destroy.",
  source: {
    recordId: 1401,
    torSlug: "el-juicio-de-dios",
    catalogueName: "el juicio de dios",
    unityArtworkId: 525,
  },
} satisfies IMyloCardEntry;
