import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Teleute",
    es: "Teleute",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Descarta 2 cartas de tu oponente al azar.",
  flavorText:
    "Su nombre significa muerte, no obedece reglas, ni a Dios alguno, ella simplemente toma lo que es suyo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 2,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          random: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1556,
    torSlug: "teleute",
    catalogueName: "teleute",
  },
} satisfies IMyloCardEntry;
