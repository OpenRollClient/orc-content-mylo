import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Espada Lusitana",
    es: "Espada Lusitana",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Espada Lusitana puede duplicar su fuerza, si lo haces, en la Fase Final es destruido.",
  flavorText:
    "Gruesa hoja que defiende Lusitania, no hay sacrificio más grande que el de estos guerreros.",
  behavior: [],
  deferredReason:
    "Dynamic bearer DoubleForce works via IncreaseBearerForce(BearerForce), but no scheduled end-of-turn bearer destruction op exists.",
  source: {
    recordId: 9068,
    torSlug: "espada_lusitana",
    catalogueName: "espada lusitana",
  },
} satisfies IMyloCardEntry;
