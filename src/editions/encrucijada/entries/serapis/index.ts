import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "298",
  name: {
    en: "Serapis",
    es: "Serapis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Serapis entra en juego, mira la Mano de tu oponente y elige una carta para que deba ponerla en la parte superior de su Mazo Castillo.",
  flavorText:
    "Los Ptolemaicos han creado a su propio dios, como consorte de Isis y protector de la siguiente vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-top",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9285,
    torSlug: "serapis",
    catalogueName: "serapis",
  },
} satisfies IMyloCardEntry;
