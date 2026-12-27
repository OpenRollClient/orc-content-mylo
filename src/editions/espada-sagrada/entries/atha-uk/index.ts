import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Atha-Uk",
    es: "Atha-Uk",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "banish"],
  abilityNotes: [
    "During your vigil, optionally destroy Atha-Uk to banish 1 card from the opposing graveyard.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes destruir a Atha-Uk para desterrar 1 carta del cementerio oponente.",
  flavorText:
    "La naturaleza tiene su orden, el más fuerte sobrevive y Atha-Uk es el primero entre los guerrero Pictos. Sus tatuajes representan batallas milenarias, que claman por nuevas victorias.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          minCount: 1,
          maxCount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1439,
    torSlug: "atha-uk",
    catalogueName: "atha-uk",
    unityArtworkId: 563,
  },
} satisfies IMyloCardEntry;
