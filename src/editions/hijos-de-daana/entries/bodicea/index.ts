import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Bodicea",
    es: "Bodicea",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, puedes barajar Bodicea en tu Mazo Castillo para que tus Aliados bloqueadores ganen 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Fue vejada en su honor, en su cuerpo, en su espíritu. La única opción es la revolución.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            flags: ["RequiresBlocking"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      responseTriggers: ["block-declaration"],
      triggerFilter: {
        side: "own",
      },
      activationCosts: [
        {
          kind: "shuffle-self-into-castle",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8887,
    torSlug: "bodicea",
    catalogueName: "bodicea",
  },
} satisfies IMyloCardEntry;
