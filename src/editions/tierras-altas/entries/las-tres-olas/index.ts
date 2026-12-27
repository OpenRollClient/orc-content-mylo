import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "305",
  name: {
    en: "Las Tres Olas",
    es: "Las Tres Olas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, juega Las Tres Olas para cancelarlo.",
  flavorText:
    "Los tres dragones del mar rodean a Irlanda con su inmenso poder.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 0,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9162,
    torSlug: "las_tres_olas",
    catalogueName: "las tres olas",
  },
} satisfies IMyloCardEntry;
