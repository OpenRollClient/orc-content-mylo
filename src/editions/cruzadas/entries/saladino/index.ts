import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Saladino",
    es: "Saladino",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En tu fase de Vigilia, Saladino genera 2 oros (Carta Única).",
  flavorText:
    "Un rey justo y benigno protege su reino, pero la sabiduría no detendrá a sus enemigos, sólo la cimitarra traerá la paz.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8735,
    torSlug: "saladino",
    catalogueName: "saladino",
  },
} satisfies IMyloCardEntry;
