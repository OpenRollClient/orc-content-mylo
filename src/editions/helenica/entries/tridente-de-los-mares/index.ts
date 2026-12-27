import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Tridente de los Mares",
    es: "Tridente de los Mares",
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
    "El Tridente de los Mares sólo puede ser portado por Poseidón. Gana 4 a la fuerza.",
  flavorText: "El cetro de Poseidon, ganado a los antiguos espíritus del mar.",
  rules: {
    forceModifiers: [
      {
        amount: 4,
        condition: "bearer",
        lineage: "none",
      },
    ],
    equipGate: {
      lineage: "none",
      cardNameKey: "poseidon",
    },
  },
  behavior: [],
  source: {
    recordId: 1572,
    torSlug: "tridente-de-los-mares",
    catalogueName: "tridente de los mares",
  },
} satisfies IMyloCardEntry;
