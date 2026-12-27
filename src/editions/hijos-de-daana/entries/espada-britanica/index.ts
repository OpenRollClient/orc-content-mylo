import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Espada Britanica",
    es: "Espada Britanica",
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
    "El portador de Espada Británica gana 4 a la fuerza y no puede ser agrupado.",
  flavorText:
    "La mejor espada que un guerrero puede querer, el mejor aliado que un hombre puede desear; su lealtad jamás te ha de faltar.",
  rules: {
    auras: [
      {
        side: "own",
        bearerOnly: 1,
        protectionFlags: ["CannotRegroup"],
      },
    ],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 4,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8992,
    torSlug: "espada_britanica",
    catalogueName: "espada britanica",
  },
} satisfies IMyloCardEntry;
