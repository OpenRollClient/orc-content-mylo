import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "246",
  name: {
    en: "Bengay",
    es: "Bengay",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Los demás Aliados en juego no pueden ser afectados por Talismanes y no pueden perder sus habilidades.",
  flavorText:
    "¡Te invoco Apophis! ¡Ven a mi! Acaba con el perro invasor, borra al persa, al griego y al sirio.",
  behavior: [],
  deferredReason:
    "Requires a CannotBeSuppressed immunity flag alongside the all-other-Allies Talisman immunity aura.",
  source: {
    recordId: 9233,
    torSlug: "bengay",
    catalogueName: "bengay",
  },
} satisfies IMyloCardEntry;
