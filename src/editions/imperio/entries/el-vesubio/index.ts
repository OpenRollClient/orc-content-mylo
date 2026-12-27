import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "El Vesubio",
    es: "El Vesubio",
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
    "En respuesta a que tu oponente juegue o active una carta que destruya sus Oros, ésta es anulada o destruida. Tu oponente bota 3 cartas.",
  flavorText:
    "Las llamas consumen lo que fue Pompeya, miles de historias, perdidas en el tiempo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "opposing",
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
      },
      responseOperations: ["destroy"],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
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
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      responseTriggers: ["ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "opposing",
        kindFlags: ["Gold"],
        zones: ["GoldPlay"],
      },
      responseOperations: ["destroy"],
    },
  ],
  source: {
    recordId: 8842,
    torSlug: "el_vesubio",
    catalogueName: "el vesubio",
  },
} satisfies IMyloCardEntry;
