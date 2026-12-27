import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Los Caminos de Roma",
    es: "Los Caminos de Roma",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye una carta oponente. Tu oponente bota 2 cartas.",
  flavorText:
    "Miles de caminos construyó el emperador, los dioses sonríen al viajero cansado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 8844,
    torSlug: "los_caminos_de_roma",
    catalogueName: "los caminos de roma",
  },
} satisfies IMyloCardEntry;
