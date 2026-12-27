import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Wanderer's Totem",
    es: "Tótem del Errante",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "banish"],
  abilityNotes: [
    "During your vigil, optionally pay 2 Gold to banish the top card of the opposing Castle.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes pagar 2 de oro para desterrar la carta superior del mazo castillo oponente.",
  flavorText:
    "Mil viajes he hecho y la soledad llena mi alma, pero sé que mi misión es noble y debo seguir, aunque nunca vuelva a mi tierra.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          matchZone: "banished",
          missZone: "banished",
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1409,
    torSlug: "totem-del-errante",
    catalogueName: "totem del errante",
    unityArtworkId: 533,
  },
} satisfies IMyloCardEntry;
