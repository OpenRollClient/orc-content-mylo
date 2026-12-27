import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Nuada Brazo de Plata",
    es: "Nuada Brazo de Plata",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Nuada Brazo de Plata sea declarado atacante o bloqueador, debes destruir uno de tus Aliados.",
  flavorText:
    "El alto Rey guía a los dioses a su victoria, sin embargo tendrá que sufrir antes de conocer la gloria.",
  behavior: [],
  deferredReason:
    "Needs block-declaration costs and player-selected non-self Ally sacrifice; CostKind.DestroyOwn auto-picks without excluding self.",
  source: {
    recordId: 8865,
    torSlug: "nuada_brazo_de_plata",
    catalogueName: "nuada brazo de plata",
  },
} satisfies IMyloCardEntry;
