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
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "own-hand-count",
        },
        {
          kind: "draw",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "selected-count",
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "opposing-hand-count",
        },
        {
          kind: "draw",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "selected-count",
        },
        {
          kind: "restrict-action",
          amount: 1,
          restrictionFlags: ["NoAttack"],
          target: {
            side: "any",
            area: "all",
            flags: [],
            lineage: "none",
          },
          durationTurns: 2,
        },
      ],
    },
  ],
  rules: {
    flags: ["BattleOnly"],
  },
  source: {
    recordId: 1327,
    torSlug: "una",
    catalogueName: "una",
    unityArtworkId: 451,
  },
} satisfies IMyloCardEntry;
