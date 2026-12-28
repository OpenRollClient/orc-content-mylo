import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Carcel para el Mal",
    es: "Carcel para el Mal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula una carta que destruya o destierre uno de tus Aliados.",
  flavorText:
    "Anubis utiliza su poder para encarcelar a los dioses del mal. Ahora le sirven como ayudantes y castigadores.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseTargetedOnly: 1,
      responseOperations: ["destroy", "destroy-opponent-ally", "banish"],
      responseTarget: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally", "Weapon", "Totem", "Gold"],
      },
      responseTargetedOnly: 1,
      responseOperations: ["destroy", "destroy-opponent-ally", "banish"],
      responseTarget: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1862,
    torSlug: "carcel-para-el-mal",
    catalogueName: "carcel para el mal",
  },
} satisfies IMyloCardEntry;
