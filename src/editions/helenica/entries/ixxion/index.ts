import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Ixxion",
    es: "Ixxion",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes desterrar a Ixxion para destruir un Aliado oponente de fuerza 1 o menor.",
  flavorText: "El cruel centauro siembra el dolor y la destrucción.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          maxTargetForce: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "titan",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1693,
    torSlug: "ixxion",
    catalogueName: "ixxion",
  },
} satisfies IMyloCardEntry;
