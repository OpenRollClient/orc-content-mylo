import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "229",
  name: {
    en: "Amkh",
    es: "Amkh",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection"],
  abilityNotes: [
    "Ra Anniversary. Relatos. Sacrifice this Gold to stop a controlled card returning to Castle.",
  ],
  flavorText:
    "Amón levantó su mirada. Entonces, reemprendió el trabajo: su madre, silenciosa. Volvió hacia el suelo su rostro luminoso, pensando en tantas cosas y mirando a su hijo con tristes ojos; Gran Dios, hágase tu voluntad.",
  goldValue: 1,
  rules: { flags: ["ActiveGold"] },
  behavior: [
    {
      trigger: "response-play",
      responseTriggers: ["shuffle", "leave-play"],
      responseDestination: "castle",
      triggerFilter: { side: "own" },
      activationCosts: [{ kind: "sacrifice-self", amount: 1 }],
      goldCost: 0,
      operations: [{ kind: "prevent-effect", amount: 0, preventKind: "departure" }],
    },
  ],
  source: {
    recordId: 1977,
    torSlug: "amkh",
    catalogueName: "amkh",
  },
} satisfies IMyloCardEntry;
