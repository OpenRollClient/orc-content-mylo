import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Gladius",
    es: "Gladius",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "destroy", "mill"],
  abilityNotes: ["Hellenic anniversary #097. Cost updated to 3 Gold."],
  abilityTextEs:
    "El portador de Gladius gana 1 a la fuerza. Si hace daño al Mazo Castillo oponente, éste debe destruir a su elección uno de sus Aliados y debe botar 3 cartas.",
  flavorText: "El arma que dominaría tres continentes.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "bearer-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          opponentChooses: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 8823,
    torSlug: "gladius",
    catalogueName: "gladius",
  },
} satisfies IMyloCardEntry;
