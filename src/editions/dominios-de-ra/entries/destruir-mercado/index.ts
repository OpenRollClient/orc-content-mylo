import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Destruir Mercado",
    es: "Destruir Mercado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tu oponente no puede usar sus cartas de Oro durante su siguiente Fase de Vigilia.",
  flavorText:
    "Los Sirios controlan el área de Canaan. Debemos destrozar su lujuria comercial, si se hacen ricos, se hacen peligrosos.",
  behavior: [],
  deferredReason:
    "Requires preventing the opponent from spending Reserve Gold during their next Vigil phase.",
  source: {
    recordId: 1878,
    torSlug: "destruir-mercado",
    catalogueName: "destruir mercado",
  },
} satisfies IMyloCardEntry;
