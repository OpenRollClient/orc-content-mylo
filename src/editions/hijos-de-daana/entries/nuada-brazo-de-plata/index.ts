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
  rules: {
    combat: {
      declarationCost: {
        kind: "destroy",
        amount: 1,
        maxTargetForce: null,
        target: {
          side: "own",
          area: "single",
          flags: ["ExcludeSelf"],
          lineage: "none",
          kindFlags: ["Ally"],
        },
        asCost: 1,
      },
    },
  },
  source: {
    recordId: 8865,
    torSlug: "nuada_brazo_de_plata",
    catalogueName: "nuada brazo de plata",
  },
} satisfies IMyloCardEntry;
