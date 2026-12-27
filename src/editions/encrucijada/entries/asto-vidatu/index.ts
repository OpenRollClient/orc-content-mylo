import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "300",
  name: {
    en: "Asto Vidatu",
    es: "Asto Vidatu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, puedes barajar a Asto Vidatu para cancelarlo, tu oponente destruye uno de sus Aliados que haya atacado.",
  flavorText:
    "Soy la muerte final hermano mío, nadie escapa. He viajado desde la hermosa Persia con un solo objetivo, barrer con la sombra de los mediocres.",
  behavior: [],
  deferredReason:
    "Requires having the opponent choose which of their own attacking Allies to destroy after cancelling the attack.",
  source: {
    recordId: 9287,
    torSlug: "asto_vidatu",
    catalogueName: "asto vidatu",
  },
} satisfies IMyloCardEntry;
