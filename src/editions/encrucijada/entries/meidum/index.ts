import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "358",
  name: {
    en: "Meidum",
    es: "Meidum",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puededs destruir a Meidum para subir a tu Mano una de tus cartas que va a ser destruida.",
  flavorText:
    "Si los misterios se pudiesen explicar, seguramente perderíamos nuestra alma, somos parte de ellos, las preguntas nos transforman en dioses.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
          toZone: "hand",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
      },
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9345,
    torSlug: "meidum",
    catalogueName: "meidum",
  },
} satisfies IMyloCardEntry;
