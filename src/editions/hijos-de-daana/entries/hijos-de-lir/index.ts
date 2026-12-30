import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Hijos de Lir",
    es: "Hijos de Lir",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "Daana Anniversary. Two Gold. Mill based on the Force of the threatened friendly Ally.",
  ],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega Hijos de Lir para que tu oponente bote tantas cartas como fuerza tenga el Aliado destruido.",
  flavorText:
    "El dolor de Lir casi destruyó Tier-na-Oge, ya que sus hijos fueron desterrados y transformados en cisnes.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "destroyed-force",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 8900,
    torSlug: "hijos_de_lir",
    catalogueName: "hijos de lir",
  },
} satisfies IMyloCardEntry;
