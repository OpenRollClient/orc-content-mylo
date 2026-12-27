import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Leucrota",
    es: "Leucrota",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Leucrota entra en juego, destruye todos los Aliados de fuerza 3 o menos.",
  flavorText:
    "El terror de las estepas cobra más vidas que un ejército de hombres armados.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          maxTargetForce: 3,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8800,
    torSlug: "leucrota",
    catalogueName: "leucrota",
  },
} satisfies IMyloCardEntry;
