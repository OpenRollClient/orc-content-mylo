import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Arde Troya",
    es: "Arde Troya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Anula o cancela una carta que afecte a los Oros en juego. Si la carta es cancelada, destrúyela. Si juegas Arde Troya en el turno oponente, éste pasa directamente a la Fase Final.",
  flavorText:
    "Por el amor a una mujer se incendia la hermosa ciudad de mármol, ya es tarde para la culpa y el arrepentimiento.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
          finishOpposingTurn: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseTarget: {
        side: "any",
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
          finishOpposingTurn: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          binding: "pending-card",
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally", "Weapon", "Totem", "Gold"],
      },
      responseTarget: {
        side: "any",
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
      },
    },
  ],
  source: {
    recordId: 1557,
    torSlug: "arde-troya",
    catalogueName: "arde troya",
  },
} satisfies IMyloCardEntry;
