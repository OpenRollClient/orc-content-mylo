import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Una",
    es: "Una",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["discard", "draw", "attack-or-block"],
  abilityNotes: [
    "Play during the Talisman war.",
    "Each player discards their hand and draws the same count they discarded.",
    "Prevent attack declarations for the next 2 turns.",
  ],
  abilityTextEs:
    "Juega a Una en guerra de Talismanes. Los jugadores descartan de su mano y roban la misma cantidad que tenían. Los 2 siguientes turnos no pueden declarar ataque.",
  flavorText:
    "La Diosa está cansada, pero aún guía a sus hijos humanos. Suyo es el don de los bosques, a magia y las estrellas.",
  behavior: [],
  deferredReason:
    "Requires snapshotting each player discarded hand size before discarding to draw the same count plus a 2-next-turns NoAttack duration.",
  source: {
    recordId: 1327,
    torSlug: "una",
    catalogueName: "una",
    unityArtworkId: 451,
  },
} satisfies IMyloCardEntry;
