import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Orfeo",
    es: "Orfeo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes nombrar una carta y luego buscarla en el Mazo Castillo oponente. Si tu oponente la tiene, destiérrala. Carta única.",
  flavorText:
    "Su canto hará llorar a las terribles Furias y acallará a las sirenas.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "MatchChosenName"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "banished",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1532,
    torSlug: "orfeo",
    catalogueName: "orfeo",
  },
} satisfies IMyloCardEntry;
