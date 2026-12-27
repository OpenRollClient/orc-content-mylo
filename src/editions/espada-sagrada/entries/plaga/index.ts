import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Plague",
    es: "Plaga",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Destroy 2 opposing Allies."],
  abilityTextEs: "Destruye dos Aliados oponentes.",
  flavorText:
    "La peste destruye las vidas de quienes toca, la miseria llama a la muerte, y la muerte es su esclavo obediente.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          minCount: 2,
          maxCount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1317,
    torSlug: "plaga",
    catalogueName: "plaga",
    unityArtworkId: 441,
  },
} satisfies IMyloCardEntry;
