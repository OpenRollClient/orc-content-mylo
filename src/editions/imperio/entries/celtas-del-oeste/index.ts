import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Celtas del Oeste",
    es: "Celtas del Oeste",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula o destruye a Julio César.",
  flavorText: "Los Galos parecen invencibles… ¡nadie se opone a César!.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 0,
        },
      ],
      triggerFilter: {
        cardNameKey: "julio-cesar",
      },
      responseTriggers: ["card-play"],
    },
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            cardNameKey: "julio-cesar",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8851,
    torSlug: "celtas_del_oeste",
    catalogueName: "celtas del oeste",
  },
} satisfies IMyloCardEntry;
