import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Flechas de Lava",
    es: "Flechas de Lava",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela un ataque oponente y tu oponente bota tantas cartas como Aliados te hayan atacado.",
  flavorText:
    "¡Mi magia protege los templos de BuBasteti! Nunca verás la luz otra vez si insististes en robar nuestros sagrados tesoros.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "total-attacker-count",
        },
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1800,
    torSlug: "flechas-de-lava",
    catalogueName: "flechas de lava",
  },
} satisfies IMyloCardEntry;
