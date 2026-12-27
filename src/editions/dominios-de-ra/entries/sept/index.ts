import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Sept",
    es: "Sept",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, debes descartar una carta por cada Aliado atacante para cancelar ese ataque.",
  flavorText:
    "Cuando Horus se transforma en Sept sabrás por qué la lucha con el mal nunca acaba. Incluso la luz del sol tiene sus garras.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "opposing",
      },
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
          perAttacker: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1948,
    torSlug: "sept",
    catalogueName: "sept",
  },
} satisfies IMyloCardEntry;
