import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Espada de Caballeria",
    es: "Espada de Caballeria",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Su portador gana 1 a la fuerza por cada Aliado oponente en juego.",
  flavorText:
    "La más poderosa espada del ejército Ateniense, capaz de cortar a un hombre en dos.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer-per-opposing-ally",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1650,
    torSlug: "espada-de-caballeria",
    catalogueName: "espada de caballeria",
  },
} satisfies IMyloCardEntry;
