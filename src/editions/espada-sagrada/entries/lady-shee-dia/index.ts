import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Lady Shee Dia",
    es: "Lady Shee Dia",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find Sir Galahad in your Castle and put him in hand.",
  ],
  abilityTextEs:
    "Cuando Lady Shee Dia entra en juego, puedes buscar a Sir Galahad en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Enamorada de un mortal, ella ha decidido vivir en Camelot, junto a su esposo, Sir Galahad, ahí se entrena en las artes de la política y la intriga.",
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
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
            cardNameKey: "sir-galahad",
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1378,
    torSlug: "lady-shee-dia",
    catalogueName: "lady shee dia",
    unityArtworkId: 502,
  },
} satisfies IMyloCardEntry;
