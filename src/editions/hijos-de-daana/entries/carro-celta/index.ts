import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Carro Celta",
    es: "Carro Celta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Carro Celta gana 4 a la fuerza. Si el portador de Carro Celta ataca, destiérralo en la Fase Final. Carta única.",
  flavorText:
    "El mismo César reconoció la efectividad de esta poderosa arma, versátil y veloz.",
  behavior: [],
  deferredReason:
    "Needs bearer-attack trigger on attached Weapons and end-of-turn scheduled Banish of the bearer.",
  source: {
    recordId: 8920,
    torSlug: "carro_celta",
    catalogueName: "carro celta",
  },
} satisfies IMyloCardEntry;
