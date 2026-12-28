import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "248",
  name: {
    en: "La Serpiente Negra",
    es: "La Serpiente Negra",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: ["Unique", "Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras La Serpiente Negra esté en juego, en tu Fase de Vigilia, sólo una vez por turno, puedes barajar 1 carta de tu Mano para buscar 2 cartas en el Mazo Castillo oponente y desterrarlas. Carta Única e Indestructible.",
  flavorText:
    "El señor del caos responde a un instinto, la destrucción… su amor por el sufrimiento no tiene límites.",
  rules: {
    flags: ["Indestructible", "Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
          toZone: "banished",
          minCount: 2,
          maxCount: 2,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-zone-count",
        count: 1,
        zones: ["Hand"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9105,
    torSlug: "la_serpiente_negra",
    catalogueName: "la serpiente negra",
  },
} satisfies IMyloCardEntry;
