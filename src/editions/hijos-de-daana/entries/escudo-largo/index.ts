import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "209",
  name: {
    en: "Escudo Largo",
    es: "Escudo Largo",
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
    "Si el portador de Escudo Largo es declarado atacante, en la Fase Final es barajado.",
  flavorText:
    "Ligeros y completos, no temas necesitarlo ya que siempre estará ahí para defenderte.",
  behavior: [],
  deferredReason:
    "Needs bearer-attack trigger on attached Weapons and end-of-turn scheduled bearer shuffle into Castle.",
  source: {
    recordId: 9066,
    torSlug: "escudo_largo",
    catalogueName: "escudo largo",
  },
} satisfies IMyloCardEntry;
