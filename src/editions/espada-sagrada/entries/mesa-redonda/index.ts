import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "235",
  name: {
    en: "Round Table",
    es: "Mesa Redonda",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["When Round Table is destroyed, destroy one opposing Gold."],
  abilityTextEs:
    "En respuesta a que Mesa Redonda sea destruido, destruye 1 oro oponente.",
  flavorText:
    "El alma de un reino yace en su héroe, sus hazañas y su espíritu.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1511,
    torSlug: "mesa-redonda",
    catalogueName: "mesa redonda",
    unityArtworkId: 635,
  },
} satisfies IMyloCardEntry;
