import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Tormento",
    es: "Tormento",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Tótem sea destruido, puedes salvarlo si destierras a Tormento.",
  flavorText:
    "Los sacerdotes de Hera lo utilizan para sus ceremonias, pero es un arma efectiva a la hora de defender el templo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Attached"],
          kindFlags: ["Weapon"],
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Totem"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1651,
    torSlug: "tormento",
    catalogueName: "tormento",
  },
} satisfies IMyloCardEntry;
