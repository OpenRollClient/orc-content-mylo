import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Hacha Sagrada",
    es: "Hacha Sagrada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Hacha Sagrada gana 1 a la fuerza. Si el portador es de raza Faraón, gana 1 a la fuerza por cada otro Aliado que tengas en juego.",
  flavorText:
    "La poderosa hoja que protege a los faraones, se dice que los dioses regalaron esta hacha a los jóvenes señores del nilo.",
  behavior: [],
  deferredReason:
    "Requires a BearerPerOtherOwnAlly force modifier condition gated on the bearer having lineage Pharaoh.",
  source: {
    recordId: 1808,
    torSlug: "hacha-sagrada",
    catalogueName: "hacha sagrada",
  },
} satisfies IMyloCardEntry;
