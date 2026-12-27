import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "280",
  name: {
    en: "Tocador",
    es: "Tocador",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a botar cartas de tu Mazo Castillo por una habilidad oponente, puedes destruir a Tocador para que tu oponente bote el mismo número de cartas.",
  flavorText:
    "La vanidad era dueña de la nobleza, no solamente de la egipcia, los griegos y romanos cayeron ante las caricias del nilo.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "reflect-damage",
          amount: 0,
          duration: "immediate",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 9267,
    torSlug: "tocador",
    catalogueName: "tocador",
  },
} satisfies IMyloCardEntry;
