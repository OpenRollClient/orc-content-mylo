import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Sir Vergenio",
    es: "Sir Vergenio",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sir Vergenio entra en juego, busca en el Mazo Castillo oponente una carta aliado de fuerza 3 o menos y envíala a su Cementerio.",
  flavorText:
    "Junto a Beufort buscarán lo innombrable, hasta que la batalla seque por completo sus venas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          maxTargetForce: 3,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    recordId: 8758,
    torSlug: "sir_vergenio",
    catalogueName: "sir vergenio",
  },
} satisfies IMyloCardEntry;
