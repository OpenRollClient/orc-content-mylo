import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Duergar",
    es: "Duergar",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Duergar entra en juego, puedes tomar hasta 2 Oros de la reserva de tu oponente y ponerlos en su reserva. En la Fase Final vuelven a la reserva oponente.",
  flavorText:
    "Malvados enanos del norte, robarán en vez de trabajar, destruirán en vez de construir, matarán en vez de crear.",
  behavior: [],
  deferredReason:
    "Needs multi-target (up to 2) temporary StealControl selection on opposing Reserve Golds.",
  source: {
    recordId: 8878,
    torSlug: "duergar",
    catalogueName: "duergar",
  },
} satisfies IMyloCardEntry;
