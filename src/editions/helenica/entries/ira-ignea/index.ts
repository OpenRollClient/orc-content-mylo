import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Ira Ignea",
    es: "Ira Ignea",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye un Aliado de fuerza 3 o menos. Puedes robar 1 carta.",
  flavorText: "Siente el fuego de mi espíritu quemar tu frágil piel.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          maxTargetForce: 3,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "draw-1",
              operations: [
                {
                  kind: "draw",
                  amount: 1,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "skip-draw",
              operations: [],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1559,
    torSlug: "ira-ignea",
    catalogueName: "ira ignea",
  },
} satisfies IMyloCardEntry;
