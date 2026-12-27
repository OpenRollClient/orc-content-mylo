import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Golpear la Raiz",
    es: "Golpear la Raiz",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tu oponente bota 2 cartas de su Mazo Castillo y roba una carta.",
  flavorText:
    "Nadie es invencible, ni siquiera los inmensos colosos estarán de pie cuando uses tu poder,",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8971,
    torSlug: "golpear_la_raiz",
    catalogueName: "golpear la raiz",
  },
} satisfies IMyloCardEntry;
