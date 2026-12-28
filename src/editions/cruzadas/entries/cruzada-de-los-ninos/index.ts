import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Cruzada de los Niños",
    es: "Cruzada de los Niños",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, descarta 2 cartas al azar de la mano de tu oponente. (Carta Única).",
  flavorText:
    "¿Qué fue de esas almas puras que partieron en busca de Tierra Santa?.",
  rules: {
    flags: ["VigilOnly", "Unique"],
  },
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
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
          },
          random: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8770,
    torSlug: "cruzada_de_los_ninos",
    catalogueName: "cruzada de los nios",
  },
} satisfies IMyloCardEntry;
