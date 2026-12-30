import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "361",
  name: {
    en: "Martillo Pesado",
    es: "Martillo Pesado",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "destroy"],
  abilityNotes: [],
  abilityTextEs: "El portador de martillo pesado solo puede ser Agrupado si pagas 3 Oros.",
  flavorText: "El arma de un campeon debe ser usada con sabiduria hermano, no olvides tu mision.",
  rules: { forceModifiers: [{ condition: "bearer", amount: 2, lineage: "none" }] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          minCount: 0,
          maxCount: 1,
          optional: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            zones: ["AllPlay"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9218,
    torSlug: "martillo_pesado",
    catalogueName: "martillo pesado",
  },
} satisfies IMyloCardEntry;
