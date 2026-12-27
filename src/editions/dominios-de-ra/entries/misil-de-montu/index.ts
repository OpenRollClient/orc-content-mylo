import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Misil de Montu",
    es: "Misil de Montu",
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
    "Si tu oponente tiene en juego dos o más Tótem, debe botar 4 cartas de su Mazo Castillo.",
  flavorText:
    "Un extraño resplandor voló por los aires, todo fue destrucción. Los sobrevivientes sólo reconocieron un nombre antes de desmayarse: Montu.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 2,
        kindFlags: ["Totem"],
        zones: ["Support"],
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 1870,
    torSlug: "misil-de-montu",
    catalogueName: "misil de montu",
  },
} satisfies IMyloCardEntry;
