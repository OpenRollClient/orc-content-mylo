import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Legionario",
    es: "Legionario",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: ["Mercenary"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes tener más de 3 Legionario en tu Mazo Castillo. Cuando Legionario entra en juego, puedes buscar Legionario en tu Mazo Castillo y ponerlo en tu mano.",
  flavorText: "Hasta los confines del mundo llegarán los hombres de Roma.",
  rules: {
    protectionFlags: ["Mercenary"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["MatchSelfName"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8813,
    torSlug: "legionario",
    catalogueName: "legionario",
  },
} satisfies IMyloCardEntry;
