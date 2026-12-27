import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Aquiles",
    es: "Aquiles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 6,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Aquiles modifica su fuerza, es destruido.",
  flavorText:
    "Hijo de una musa, el más poderoso de los hombres sólo tiene un punto débil.",
  behavior: [
    {
      trigger: "on-force-modified",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      triggerFilter: {
        side: "own",
        cardNameKey: "aquiles",
      },
    },
  ],
  source: {
    recordId: 1539,
    torSlug: "aquiles",
    catalogueName: "aquiles",
  },
} satisfies IMyloCardEntry;
