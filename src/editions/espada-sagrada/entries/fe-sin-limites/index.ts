import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Boundless Faith",
    es: "Fe sin Límites",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: ["Flash"],
  abilityFamilies: ["play-permission", "cancel-or-suppress"],
  abilityNotes: ["Play at any time to cancel a Talisman."],
  abilityTextEs:
    "Fe sin Límites puede ser jugada, en cualquier momento, para anular un Talismán.",
  flavorText:
    "El aire era extraño, y los pasos del dragón estaban cerca. Pero el no temía, jamás vaciló; Arturo, la inspiración de un pueblo.",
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
          amount: 1,
        },
      ],
      triggerFilter: {
        kindFlags: ["Talisman"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  original: {
    kind: "talisman",
    printedKeywords: [],
  },
  source: {
    recordId: 1322,
    torSlug: "fe-sin-limite",
    catalogueName: "fe sin limite",
    unityArtworkId: 446,
  },
} satisfies IMyloCardEntry;
