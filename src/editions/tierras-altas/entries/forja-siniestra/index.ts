import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "307",
  name: {
    en: "Forja Siniestra",
    es: "Forja Siniestra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Forja Siniestra para buscar un Arma en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Sí, estamos listos mi amo, mañana tendremos listo su ejército. Seremos una pesadilla para los ilusos.",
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
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "support",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 9164,
    torSlug: "forja_siniestra",
    catalogueName: "forja siniestra",
  },
} satisfies IMyloCardEntry;
