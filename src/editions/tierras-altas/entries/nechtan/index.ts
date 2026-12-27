import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "286",
  name: {
    en: "Nechtan",
    es: "Nechtan",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente utilice una habilidad de carta para ver tu Mano, puedes destruir a Nechtan para Anular o Destruir esa carta.",
  flavorText:
    "Su misión es custodiar la fuente del conocimiento de las garras del mal, aunque esto le cueste su existencia inmortal.",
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
      },
      responseRevealsHand: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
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
      ],
      responseTriggers: ["ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseRevealsHand: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9143,
    torSlug: "nechtan",
    catalogueName: "nechtan",
  },
} satisfies IMyloCardEntry;
