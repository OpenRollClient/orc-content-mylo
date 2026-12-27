import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Maza de Guerra",
    es: "Maza de Guerra",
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
    "Su portador gana + 2 a la fuerza y no puede ser afectado por Talismanes.",
  flavorText: "Efectiva, violenta y sucia…¿puedes pedir más?.",
  rules: {
    flags: ["BearerTalismanProtected"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8761,
    torSlug: "maza_de_guerra",
    catalogueName: "maza de guerra",
  },
} satisfies IMyloCardEntry;
