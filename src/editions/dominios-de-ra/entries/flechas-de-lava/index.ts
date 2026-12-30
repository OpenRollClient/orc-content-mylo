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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill", "cancel-or-suppress"],
  abilityNotes: [
    "Ra #148. Cancel the opposing attack and mill the greatest Force among all opposing Allies in play.",
  ],
  abilityTextEs:
    "Cancela un ataque oponente y tu oponente bota tantas cartas como Aliados te hayan atacado.",
  flavorText:
    "¡Mi magia protege los templos de BuBasteti! Nunca verás la luz otra vez si insististes en robar nuestros sagrados tesoros.",
  rules: { flags: ["Flash"] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration"],
      operations: [
        { kind: "cancel-ability-or-attack", amount: 1 },
        { kind: "mill-opponent", amount: 1, dynamicAmount: "highest-opposing-ally-force" },
      ],
    },
  ],
  source: {
    recordId: 1800,
    torSlug: "flechas-de-lava",
    catalogueName: "flechas de lava",
  },
} satisfies IMyloCardEntry;
