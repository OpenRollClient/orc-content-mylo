import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Aceite de Oliva",
    es: "Aceite de Oliva",
  },
  kind: "gold",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "banish"],
  abilityNotes: [
    "Exile this Gold from Reserve in Vigil to bring a Gold from the Castle into play.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, si Aceite de Oliva está en tu reserva, puedes desterrarlo para buscar 1 Oro en tu Mazo Castillo y ponerlo en juego.",
  flavorText:
    "Roma construyó su fortuna a base de este producto, es mejor ser un mercader rico, que un soldado pobre.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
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
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "reserve",
          placement: "free-play",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
          zones: ["Reserve"],
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8854,
    torSlug: "aceite_de_oliva",
    catalogueName: "aceite de oliva",
  },
} satisfies IMyloCardEntry;
