import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "313",
  name: {
    en: "Fuente del Saber",
    es: "Fuente del Saber",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes descartar un Talismán para buscar otro en tu Mazo Castillo o Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Todo lo que fue será o está siendo está en este punto hermano, no debes buscar más.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
          kindFlags: ["Talisman"],
        },
      ],
    },
  ],
  source: {
    recordId: 9170,
    torSlug: "fuente_del_saber",
    catalogueName: "fuente del saber",
  },
} satisfies IMyloCardEntry;
