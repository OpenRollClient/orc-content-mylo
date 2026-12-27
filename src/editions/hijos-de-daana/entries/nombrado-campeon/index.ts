import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Nombrado Campeon",
    es: "Nombrado Campeon",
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
    "En respuesta a que un Aliado sea destruido, juega Nombrado Campeón para salvarlo.",
  flavorText:
    "Es el honor más alto para un guerrero, si eres capaz de proteger a tu rey, eres digno de llamarte Campeón.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
      ],
      triggerFilter: {
        side: "any",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8973,
    torSlug: "nombrado_campeon",
    catalogueName: "nombrado campeon",
  },
} satisfies IMyloCardEntry;
