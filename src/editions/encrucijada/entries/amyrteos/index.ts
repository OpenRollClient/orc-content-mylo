import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "281",
  name: {
    en: "Amyrteos",
    es: "Amyrteos",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Amyrteos sale del juego, puedes buscar un Oro en tu Mazo Castillo y ponerlo en juego.",
  flavorText:
    "Salvador de Egipto, nunca mires el futuro, sólo hoy es importante: salva al pueblo, mañana otros tendrán que tomar tu camino.",
  behavior: [
    {
      trigger: "leave",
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
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "reserve",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9268,
    torSlug: "amyrteos",
    catalogueName: "amyrteos",
  },
} satisfies IMyloCardEntry;
