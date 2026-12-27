import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Helena",
    es: "Helena",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 0,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para bajar Helena, debes destruir uno de tus Aliados de raza Héroe.",
  flavorText:
    "Muchos soldados murieron por culpa del amor que tantos hombres profesaron por ella.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      activationCosts: [
        {
          kind: "destroy-own",
          amount: 1,
          zones: ["Defense", "Attack"],
          kindFlags: ["Ally"],
          lineage: "hero",
        },
      ],
    },
  ],
  source: {
    recordId: 1665,
    torSlug: "helena",
    catalogueName: "helena",
  },
} satisfies IMyloCardEntry;
