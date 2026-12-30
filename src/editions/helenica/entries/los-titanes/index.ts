import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Los Titanes",
    es: "Los Titanes",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "LBPB25-12. Optionally find a Titan in your Castle or Graveyard on entry and when attacking.",
  ],
  abilityTextEs:
    "Cuando Los Titanes entra en juego, busca un Aliado de raza Titán en tu Mazo Castillo o Cementerio y ponlo en tu mano.",
  flavorText:
    "Doce eran los Titanes, cada uno representaba un aspecto distinto de la creación, pero su celo los condenó a las profundidades de Tártaro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "titan",
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "titan",
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1541,
    torSlug: "los-titanes",
    catalogueName: "los titanes",
  },
} satisfies IMyloCardEntry;
